import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { User } from 'firebase/auth'
import { 
  MessageCircle, 
  Users, 
  Image, 
  Video, 
  FileText, 
  Settings, 
  LogOut,
  Hash,
  Server
} from 'lucide-react'
import { logout, getUserProfile, UserProfile } from '../lib/auth'
import { auth } from '../lib/firebase'

const HomePage = () => {
  const [user, setUser] = useState<User | null>(auth.currentUser)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      if (user) {
        try {
          const userProfile = await getUserProfile(user.uid)
          setProfile(userProfile)
        } catch (error) {
          console.error('Error loading profile:', error)
        }
      }
      setLoading(false)
    }

    loadProfile()
  }, [user])

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-color border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageCircle size={32} className="text-primary-color" />
              <div>
                <h1 className="text-xl font-bold">PenYap</h1>
                <p className="text-sm text-text-secondary">Welcome back, {profile?.displayName || user?.displayName}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-text-secondary hover:text-text"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Chat Section */}
          <Link to="/chat" className="group">
            <div className="bg-surface rounded-lg p-6 border border-border hover:border-primary-color transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary-color/10 rounded-full">
                  <MessageCircle className="text-primary-color" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold group-hover:text-primary-color transition-colors">Chat</h3>
                  <p className="text-sm text-text-secondary">Start conversations</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary">
                Join servers, create channels, and chat with friends in real-time.
              </p>
            </div>
          </Link>

          {/* Groups */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-500/10 rounded-full">
                <Users className="text-green-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Groups</h3>
                <p className="text-sm text-text-secondary">Connect with communities</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              Create or join groups based on your interests.
            </p>
            <button className="mt-3 text-sm text-primary-color hover:underline">
              Coming Soon
            </button>
          </div>

          {/* Stories & Posts */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-500/10 rounded-full">
                <Image className="text-purple-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Stories & Posts</h3>
                <p className="text-sm text-text-secondary">Share your moments</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              Share photos, videos, and stories with your network.
            </p>
            <button className="mt-3 text-sm text-primary-color hover:underline">
              Coming Soon
            </button>
          </div>

          {/* Voice Messages */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-orange-500/10 rounded-full">
                <Video className="text-orange-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Voice & Video</h3>
                <p className="text-sm text-text-secondary">Rich media sharing</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              Send voice messages and video calls with friends.
            </p>
            <button className="mt-3 text-sm text-primary-color hover:underline">
              Coming Soon
            </button>
          </div>

          {/* File Sharing */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-500/10 rounded-full">
                <FileText className="text-blue-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">File Sharing</h3>
                <p className="text-sm text-text-secondary">Share documents & files</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              Upload and share files with your contacts securely.
            </p>
            <button className="mt-3 text-sm text-primary-color hover:underline">
              Coming Soon
            </button>
          </div>

          {/* Settings */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gray-500/10 rounded-full">
                <Settings className="text-gray-500" size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Settings</h3>
                <p className="text-sm text-text-secondary">Customize your experience</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              Manage your account, privacy, and notification settings.
            </p>
            <button className="mt-3 text-sm text-primary-color hover:underline">
              Coming Soon
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-surface rounded-lg border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <p className="text-text-secondary text-sm mt-1">Your latest interactions</p>
          </div>
          <div className="p-6">
            <div className="text-center py-8 text-text-secondary">
              <MessageCircle size={48} className="mx-auto mb-4 opacity-50" />
              <p>No recent activity yet.</p>
              <p className="text-sm mt-2">Start chatting to see your activity here!</p>
              <Link 
                to="/chat" 
                className="inline-block mt-4 px-4 py-2 bg-primary-color text-white rounded-lg hover:bg-primary-hover transition-colors"
              >
                Start Chatting
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
