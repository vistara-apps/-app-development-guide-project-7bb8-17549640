
'use client'

import { useState } from 'react'
import { useOpenUrl } from '@coinbase/onchainkit/minikit'
import { Button } from './ui/Button'
import { Share2, Link, Copy, Check } from 'lucide-react'

interface ShareButtonProps {
  leaderboardId: string
  leaderboardName: string
}

export function ShareButton({ leaderboardId, leaderboardName }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)
  const [showOptions, setShowOptions] = useState(false)
  const openUrl = useOpenUrl()

  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/leaderboard/${leaderboardId}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy link:', err)
    }
  }

  const handleShareToFarcaster = () => {
    const text = `Check out this leaderboard: ${leaderboardName}`
    const farcasterUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(shareUrl)}`
    openUrl(farcasterUrl)
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setShowOptions(!showOptions)}
        className="inline-flex items-center space-x-sm"
      >
        <Share2 className="w-4 h-4" />
        <span>Share</span>
      </Button>

      {showOptions && (
        <div className="absolute right-0 top-full mt-sm bg-surface border border-border rounded-md shadow-card z-10 min-w-48">
          <button
            onClick={handleCopyLink}
            className="w-full flex items-center space-x-md px-md py-md hover:bg-bg text-left transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>

          <button
            onClick={handleShareToFarcaster}
            className="w-full flex items-center space-x-md px-md py-md hover:bg-bg text-left transition-colors"
          >
            <Link className="w-4 h-4" />
            <span>Share to Farcaster</span>
          </button>
        </div>
      )}

      {showOptions && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowOptions(false)}
        />
      )}
    </div>
  )
}
