import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './firebase';

export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: any;
  lastSeen: any;
}

// Sign up with username and password (creates email under the hood)
export async function signUpWithUsername(
  username: string,
  password: string,
  email?: string
): Promise<{ user: User; profile: UserProfile }> {
  // Check if username is already taken
  const usernameQuery = query(
    collection(db, 'users'),
    where('username', '==', username.toLowerCase())
  );
  const usernameSnapshot = await getDocs(usernameQuery);
  
  if (!usernameSnapshot.empty) {
    throw new Error('Username is already taken');
  }

  // Use provided email or generate one based on username
  const userEmail = email || `${username.toLowerCase()}@penyap.local`;
  
  // Create Firebase auth account
  const credential = await createUserWithEmailAndPassword(auth, userEmail, password);
  
  // Update the user's display name
  await updateProfile(credential.user, {
    displayName: username,
  });

  // Create user profile in Firestore
  const profile: UserProfile = {
    uid: credential.user.uid,
    username: username.toLowerCase(),
    email: userEmail,
    displayName: username,
    photoURL: credential.user.photoURL || '',
    createdAt: serverTimestamp(),
    lastSeen: serverTimestamp(),
  };

  await setDoc(doc(db, 'users', credential.user.uid), profile);

  return { user: credential.user, profile };
}

// Sign in with username and password
export async function signInWithUsername(
  username: string,
  password: string
): Promise<User> {
  // Find user by username
  const usernameQuery = query(
    collection(db, 'users'),
    where('username', '==', username.toLowerCase())
  );
  const usernameSnapshot = await getDocs(usernameQuery);
  
  if (usernameSnapshot.empty) {
    throw new Error('Username not found');
  }

  const userDoc = usernameSnapshot.docs[0];
  const userData = userDoc.data() as UserProfile;
  
  // Sign in with email and password
  const credential = await signInWithEmailAndPassword(auth, userData.email, password);
  
  // Update last seen
  await setDoc(doc(db, 'users', credential.user.uid), {
    lastSeen: serverTimestamp(),
  }, { merge: true });

  return credential.user;
}

// Sign out
export async function logout(): Promise<void> {
  await signOut(auth);
}

// Get user profile
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const userDoc = await getDoc(doc(db, 'users', uid));
  
  if (!userDoc.exists()) {
    return null;
  }
  
  return userDoc.data() as UserProfile;
}

// Listen to auth state changes
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

// Check if username is available
export async function isUsernameAvailable(username: string): Promise<boolean> {
  const usernameQuery = query(
    collection(db, 'users'),
    where('username', '==', username.toLowerCase())
  );
  const usernameSnapshot = await getDocs(usernameQuery);
  
  return usernameSnapshot.empty;
}
