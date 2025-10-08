import React from 'react'

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-primary-color border-t-transparent rounded-full animate-spin"></div>
        <p className="text-text-secondary">Loading PenYap...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
