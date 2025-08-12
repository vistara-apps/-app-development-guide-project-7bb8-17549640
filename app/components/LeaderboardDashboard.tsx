
'use client'

import { useState, useEffect } from 'react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Trophy, Users, Calendar, Share2 } from 'lucide-react'

interface Leaderboard {
  id: string
  name: string
  description: string
  dataSource: string
  entryCount: number
  createdAt: string
  ownerFid: string
}

interface LeaderboardDashboardProps {
  onViewLeaderboard: (id: string) => void
}

export function LeaderboardDashboard({ onViewLeaderboard }: LeaderboardDashboardProps) {
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching leaderboards - in real app, this would be from Supabase
    setTimeout(() => {
      setLeaderboards([
        {
          id: '1',
          name: 'Top Casters This Week',
          description: 'Most active Farcaster users by cast count',
          dataSource: 'Farcaster',
          entryCount: 156,
          createdAt: '2024-01-15',
          ownerFid: 'user123'
        },
        {
          id: '2', 
          name: 'NFT Minting Leaders',
          description: 'Users with most NFT mints on Base',
          dataSource: 'Airstack',
          entryCount: 89,
          createdAt: '2024-01-14',
          ownerFid: 'user456'
        },
        {
          id: '3',
          name: 'Token Transfer Volume',
          description: 'Highest value token transfers this month',
          dataSource: 'Airstack', 
          entryCount: 234,
          createdAt: '2024-01-13',
          ownerFid: 'user789'
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <div className="space-y-lg">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-text-primary mb-md">Loading Leaderboards...</h2>
          <div className="animate-pulse space-y-md">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card h-32 bg-border"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (leaderboards.length === 0) {
    return (
      <div className="text-center space-y-lg">
        <Trophy className="w-16 h-16 text-text-secondary mx-auto" />
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-md">No Leaderboards Yet</h2>
          <p className="text-text-secondary mb-lg">
            Create your first leaderboard to start ranking community members based on their onchain and social activity.
          </p>
          <Button variant="primary">
            Get Started
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <div className="text-center mb-xl">
        <h2 className="text-xl font-semibold text-text-primary mb-md">Active Leaderboards</h2>
        <p className="text-text-secondary">
          Discover and track community rankings across different metrics
        </p>
      </div>

      <div className="grid gap-lg">
        {leaderboards.map((leaderboard) => (
          <Card
            key={leaderboard.id}
            onClick={() => onViewLeaderboard(leaderboard.id)}
            className="hover:border-primary/30 cursor-pointer"
          >
            <div className="flex justify-between items-start mb-md">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary mb-sm">
                  {leaderboard.name}
                </h3>
                <p className="text-text-secondary text-sm mb-md">
                  {leaderboard.description}
                </p>
              </div>
              <div className="flex items-center space-x-sm text-text-secondary">
                <Share2 className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-lg">
                <div className="flex items-center space-x-sm text-text-secondary">
                  <Users className="w-4 h-4" />
                  <span>{leaderboard.entryCount} entries</span>
                </div>
                <div className="flex items-center space-x-sm text-text-secondary">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(leaderboard.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="bg-accent/10 text-accent px-md py-sm rounded text-xs font-medium">
                {leaderboard.dataSource}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
