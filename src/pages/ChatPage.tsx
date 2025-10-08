import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  MessageCircle, 
  Hash, 
  Users, 
  Settings, 
  Plus, 
  Send,
  Paperclip,
  Smile,
  Home
} from 'lucide-react'

const ChatPage = () => {
  const { serverId, channelId } = useParams()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<any[]>([])

  // Mock data for development
  const mockServers = [
    { id: 'general', name: 'General', icon: '🏠' },
    { id: 'gaming', name: 'Gaming', icon: '🎮' },
    { id: 'music', name: 'Music', icon: '🎵' },
  ]

  const mockChannels = [
    { id: 'welcome', name: 'welcome', type: 'text' },
    { id: 'general-chat', name: 'general-chat', type: 'text' },
    { id: 'random', name: 'random', type: 'text' },
    { id: 'voice-1', name: 'General Voice', type: 'voice' },
  ]

  const mockMessages = [
    {
      id: '1',
      author: { name: 'PenYap Bot', avatar: '🤖' },
      content: 'Welcome to PenYap! Start chatting with your friends.',
      timestamp: new Date().toISOString(),
    },
    {
      id: '2', 
      author: { name: 'Demo User', avatar: '👤' },
      content: 'This is a placeholder chat interface. Firebase integration will make this real-time!',
      timestamp: new Date().toISOString(),
    }
  ]

  useEffect(() => {
    // Load mock messages for now
    setMessages(mockMessages)
  }, [channelId])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    // Mock sending message
    const newMessage = {
      id: Date.now().toString(),
      author: { name: 'You', avatar: '😊' },
      content: message,
      timestamp: new Date().toISOString(),
    }

    setMessages(prev => [...prev, newMessage])
    setMessage('')
  }

  return (
    <div className="h-screen flex bg-background">
      {/* Server Sidebar */}
      <div className="w-16 bg-surface border-r border-border flex flex-col items-center py-4 space-y-2">
        <Link to="/home" className="mb-4">
          <div className="w-12 h-12 bg-primary-color rounded-full flex items-center justify-center hover:rounded-xl transition-all">
            <Home size={24} className="text-white" />
          </div>
        </Link>
        
        <div className="w-8 h-0.5 bg-border rounded-full mb-2"></div>
        
        {mockServers.map((server) => (
          <Link
            key={server.id}
            to={`/chat/${server.id}/welcome`}
            className={`w-12 h-12 bg-input-bg rounded-full flex items-center justify-center hover:rounded-xl transition-all text-2xl ${
              serverId === server.id ? 'bg-primary-color text-white rounded-xl' : 'hover:bg-primary-color/20'
            }`}
          >
            {server.icon}
          </Link>
        ))}
        
        <button className="w-12 h-12 bg-input-bg rounded-full flex items-center justify-center hover:bg-green-500 hover:rounded-xl transition-all group">
          <Plus size={20} className="text-text-secondary group-hover:text-white" />
        </button>
      </div>

      {/* Channel Sidebar */}
      <div className="w-60 bg-surface border-r border-border flex flex-col">
        {/* Server Header */}
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-lg">
            {mockServers.find(s => s.id === serverId)?.name || 'Select a Server'}
          </h2>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="mb-4">
            <div className="flex items-center justify-between px-2 py-1 mb-1">
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                Text Channels
              </span>
              <Plus size={14} className="text-text-secondary hover:text-text cursor-pointer" />
            </div>
            
            {mockChannels.filter(ch => ch.type === 'text').map((channel) => (
              <Link
                key={channel.id}
                to={`/chat/${serverId || 'general'}/${channel.id}`}
                className={`flex items-center gap-2 px-2 py-1 rounded hover:bg-input-bg group ${
                  channelId === channel.id ? 'bg-input-bg text-white' : 'text-text-secondary'
                }`}
              >
                <Hash size={16} />
                <span className="text-sm">{channel.name}</span>
              </Link>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between px-2 py-1 mb-1">
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                Voice Channels
              </span>
              <Plus size={14} className="text-text-secondary hover:text-text cursor-pointer" />
            </div>
            
            {mockChannels.filter(ch => ch.type === 'voice').map((channel) => (
              <div
                key={channel.id}
                className="flex items-center gap-2 px-2 py-1 rounded hover:bg-input-bg text-text-secondary cursor-pointer"
              >
                <Users size={16} />
                <span className="text-sm">{channel.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* User Panel */}
        <div className="p-2 bg-input-bg border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-color rounded-full flex items-center justify-center text-sm">
              😊
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">Your Username</div>
              <div className="text-xs text-text-secondary truncate">#1234</div>
            </div>
            <button className="text-text-secondary hover:text-text">
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Channel Header */}
        <div className="h-12 bg-surface border-b border-border flex items-center px-4">
          <Hash size={20} className="text-text-secondary mr-2" />
          <h3 className="font-semibold">
            {mockChannels.find(ch => ch.id === channelId)?.name || 'Select a channel'}
          </h3>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex gap-3">
              <div className="w-10 h-10 bg-primary-color/20 rounded-full flex items-center justify-center text-lg">
                {message.author.avatar}
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-semibold text-sm">{message.author.name}</span>
                  <span className="text-xs text-text-secondary">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-text">{message.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 bg-surface border-t border-border">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <button
              type="button"
              className="p-2 text-text-secondary hover:text-text rounded-md hover:bg-input-bg transition-colors"
            >
              <Paperclip size={20} />
            </button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Message #${mockChannels.find(ch => ch.id === channelId)?.name || 'channel'}`}
                className="w-full bg-input-bg border-0 rounded-lg py-3 px-4 pr-12 focus:ring-2 focus:ring-primary-color"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text"
              >
                <Smile size={20} />
              </button>
            </div>
            
            <button
              type="submit"
              disabled={!message.trim()}
              className="p-2 bg-primary-color text-white rounded-md hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>

      {/* Members Sidebar (optional) */}
      <div className="w-60 bg-surface border-l border-border p-4 hidden lg:block">
        <h4 className="font-semibold mb-4">Members - Online (2)</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-3 p-2 rounded hover:bg-input-bg">
            <div className="relative">
              <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center text-sm">
                😊
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-surface rounded-full"></div>
            </div>
            <span className="text-sm">You</span>
          </div>
          
          <div className="flex items-center gap-3 p-2 rounded hover:bg-input-bg">
            <div className="relative">
              <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center text-sm">
                🤖
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-surface rounded-full"></div>
            </div>
            <span className="text-sm">PenYap Bot</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatPage
