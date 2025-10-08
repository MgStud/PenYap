import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  UploadTaskSnapshot,
} from 'firebase/storage';
import { storage } from './firebase';

export interface UploadProgress {
  progress: number;
  totalBytes: number;
  transferredBytes: number;
}

// Upload file with progress tracking
export function uploadFileWithProgress(
  file: File,
  path: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress?.({
          progress,
          totalBytes: snapshot.totalBytes,
          transferredBytes: snapshot.bytesTransferred,
        });
      },
      (error) => {
        reject(error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
}

// Simple file upload
export async function uploadFile(file: File, path: string): Promise<string> {
  const storageRef = ref(storage, path);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}

// Delete file
export async function deleteFile(path: string): Promise<void> {
  const storageRef = ref(storage, path);
  await deleteObject(storageRef);
}

// Generate file path for different types
export function generateFilePath(
  type: 'images' | 'videos' | 'audio' | 'documents' | 'avatars',
  userId: string,
  fileName: string
): string {
  const timestamp = Date.now();
  const extension = fileName.split('.').pop();
  return `${type}/${userId}/${timestamp}.${extension}`;
}

// Upload user avatar
export async function uploadAvatar(
  file: File,
  userId: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<string> {
  const path = generateFilePath('avatars', userId, file.name);
  return uploadFileWithProgress(file, path, onProgress);
}

// Upload message attachment
export async function uploadMessageAttachment(
  file: File,
  userId: string,
  messageId: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<string> {
  const fileType = file.type.startsWith('image/') ? 'images' :
                   file.type.startsWith('video/') ? 'videos' :
                   file.type.startsWith('audio/') ? 'audio' : 'documents';
  
  const path = `messages/${userId}/${messageId}/${Date.now()}-${file.name}`;
  return uploadFileWithProgress(file, path, onProgress);
}

// Upload story/post media
export async function uploadPostMedia(
  file: File,
  userId: string,
  postId: string,
  onProgress?: (progress: UploadProgress) => void
): Promise<string> {
  const fileType = file.type.startsWith('image/') ? 'images' :
                   file.type.startsWith('video/') ? 'videos' : 'documents';
  
  const path = `posts/${userId}/${postId}/${Date.now()}-${file.name}`;
  return uploadFileWithProgress(file, path, onProgress);
}

// Validate file type and size
export function validateFile(
  file: File,
  allowedTypes: string[],
  maxSizeBytes: number
): { isValid: boolean; error?: string } {
  if (!allowedTypes.some(type => file.type.startsWith(type))) {
    return {
      isValid: false,
      error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`
    };
  }

  if (file.size > maxSizeBytes) {
    const maxSizeMB = maxSizeBytes / (1024 * 1024);
    return {
      isValid: false,
      error: `File too large. Maximum size: ${maxSizeMB}MB`
    };
  }

  return { isValid: true };
}
