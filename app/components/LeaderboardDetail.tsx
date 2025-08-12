'use client'

import { useState } from 'react'

interface Leaderboard {
  id: string
  name: string
  description: string
  dataSource: string
  metric: string
  createdAt: string
}

interface LeaderboardDetailProps {
  leaderboard: Leaderboard
}

interface LeaderboardEntry {
  rank: number
  userIdentifier: string
  displayName: string
  score: number
}

export function LeaderboardDetail({ leaderboard }: LeaderboardDetailProps) {
  // Mock data for demonstration
  const [entries] = useState<LeaderboardEntry[]>([
    { rank: 1, userIdentifier: 'user1', displayName: 'Alice.eth', score: 1250 },
    { rank: 2, userIdentifier: 'user2', displayName: 'Bob Builder', score: 1180 },
    { rank: 3, userIdentifier: 'user3', displayName: 'Charlie.base', score: 1050 },
    { rank: 4, userIdentifier: 'user4', displayName: 'Diana Dev', score: 980 },
    { rank: 5, userIdentifier: 'user5', displayName: 'Eve Explorer', score: 920 },
    { rank: 6, userIdentifier: 'user6', displayName: 'Frank.eth', score: 850 },
    { rank: 7, userIdentifier: 'user7', displayName: 'Grace Gamer', score: 780 },
    { rank: 8, userIdentifier: 'user8', displayName: 'Henry Hacker', score: 720 },
    { rank: 9, userIdentifier: 'user9', displayName: 'Ivy Innovator', score: 650 },
    { rank: 10, userIdentifier: 'user10', displayName: 'Jack.base', score: 580 }
  ])

  const getMetricLabel = (metric: string) => {
    const labels: Record<string, string> = {
      cast_count: 'Casts',
      follower_count: 'Followers',
      recent_activity: 'Activity Score',
      mint_count: 'Mints',
      token_transfers: 'Transfers',
      transaction_volume: 'Volume (ETH)'
    }
    return labels[metric] || metric
  }

  const formatScore = (score: number, metric: string) => {
    if (metric === 'transaction_volume') {
      return `${(score / 1000).toFixed(2)} ETH`
    }
    return score.toLocaleString()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: leaderboard.name,
        text: leaderboard.description,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">
              {leaderboard.name}
            </h2>
            <p className="text-text-secondary">
              {leaderboard.description}
            </p>
          </div>
          <button
            onClick={handleShare}
            className="btn-outline"
          >
            Share
          </button>
        </div>
        
        <div className="flex gap-4 text-sm">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded">
            {leaderboard.dataSource === 'farcaster' ? 'Farcaster' : 'Onchain'}
          </span>
          <span className="text-text-secondary">
            Metric: {getMetricLabel(leaderboard.metric)}
          </span>
          <span className="text-text-secondary">
            Updated: Just now
          </span>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Rankings</h3>
        
        <div className="space-y-2">
          {entries.map((entry) => (
            <div
              key={entry.userIdentifier}
              className={`flex items-center justify-between p-3 rounded-md transition-colors duration-200 ${
                entry.rank <= 3 
                  ? 'bg-accent/10 border border-accent/20' 
                  : 'bg-surface border border-text-secondary/10 hover:bg-text-secondary/5'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  entry.rank === 1 ? 'bg-yellow-500 text-white' :
                  entry.rank === 2 ? 'bg-gray-400 text-white' :
                  entry.rank === 3 ? 'bg-amber-600 text-white' :
                  'bg-text-secondary/20 text-text-primary'
                }`}>
                  {entry.rank}
                </div>
                <div>
                  <p className="font-medium text-text-primary">
                    {entry.displayName}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {entry.userIdentifier}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-text-primary">
                  {formatScore(entry.score, leaderboard.metric)}
                </p>
                <p className="text-xs text-text-secondary">
                  {getMetricLabel(leaderboard.metric)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
