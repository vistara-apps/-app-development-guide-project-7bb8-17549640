
'use client'

import { useState, useEffect } from 'react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { LeaderboardTable } from './LeaderboardTable'
import { ShareButton } from './ShareButton'
import { Trophy, Users, Calendar, ExternalLink } from 'lucide-react'

interface LeaderboardEntry {
  id: string
  rank: number
  userDisplayName: string
  userIdentifier: string
  score: number
}

interface LeaderboardDetails {
  id: string
  name: string
  description: string
  dataSource: string
  rankingMetric: string
  createdAt: string
  entryCount: number
  entries: LeaderboardEntry[]
}

interface ViewLeaderboardProps {
  leaderboardId: string
}

export function ViewLeaderboard({ leaderboardId }: ViewLeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching leaderboard data - in real app, this would be from Supabase + API calls
    setTimeout(() => {
      const mockData: LeaderboardDetails = {
        id: leaderboardId,
        name: 'Top Casters This Week',
        description: 'Most active Farcaster users by cast count',
        dataSource: 'Farcaster',
        rankingMetric: 'cast_count',
        createdAt: '2024-01-15',
        entryCount: 156,
        entries: [
          { id: '1', rank: 1, userDisplayName: 'alice.eth', userIdentifier: 'fid:123', score: 47 },
          { id: '2', rank: 2, userDisplayName: 'bob.base', userIdentifier: 'fid:456', score: 42 },
          { id: '3', rank: 3, userDisplayName: 'charlie', userIdentifier: 'fid:789', score: 38 },
          { id: '4', rank: 4, userDisplayName: 'diana.xyz', userIdentifier: 'fid:101', score: 35 },
          { id: '5', rank: 5, userDisplayName: 'eve.fc', userIdentifier: 'fid:202', score: 31 },
          { id: '6', rank: 6, userDisplayName: 'frank.base', userIdentifier: 'fid:303', score: 28 },
          { id: '7', rank: 7, userDisplayName: 'grace', userIdentifier: 'fid:404', score: 26 },
          { id: '8', rank: 8, userDisplayName: 'henry.eth', userIdentifier: 'fid:505', score: 23 },
          { id: '9', rank: 9, userDisplayName: 'iris.fc', userIdentifier: 'fid:606', score: 21 },
          { id: '10', rank: 10, userDisplayName: 'jack.base', userIdentifier: 'fid:707', score: 19 }
        ]
      }
      setLeaderboard(mockData)
      setLoading(false)
    }, 1000)
  }, [leaderboardId])

  if (loading) {
    return (
      <div className="space-y-lg">
        <div className="animate-pulse">
          <div className="card">
            <div className="h-8 bg-border rounded mb-md"></div>
            <div className="h-4 bg-border rounded mb-lg w-2/3"></div>
            <div className="space-y-md">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-12 bg-border rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!leaderboard) {
    return (
      <div className="text-center">
        <Trophy className="w-16 h-16 text-text-secondary mx-auto mb-md" />
        <h2 className="text-xl font-semibold text-text-primary mb-md">Leaderboard Not Found</h2>
        <p className="text-text-secondary">The requested leaderboard could not be loaded.</p>
      </div>
    )
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <Card>
        <div className="flex justify-between items-start mb-lg">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-text-primary mb-md">
              {leaderboard.name}
            </h1>
            <p className="text-text-secondary mb-lg">
              {leaderboard.description}
            </p>
          </div>
          <ShareButton leaderboardId={leaderboard.id} leaderboardName={leaderboard.name} />
        </div>

        <div className="flex items-center space-x-lg text-sm text-text-secondary mb-lg">
          <div className="flex items-center space-x-sm">
            <Users className="w-4 h-4" />
            <span>{leaderboard.entryCount} participants</span>
          </div>
          <div className="flex items-center space-x-sm">
            <Calendar className="w-4 h-4" />
            <span>Created {new Date(leaderboard.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="bg-accent/10 text-accent px-md py-sm rounded text-xs font-medium">
            {leaderboard.dataSource}
          </div>
        </div>

        <LeaderboardTable entries={leaderboard.entries} />

        {leaderboard.entries.length < leaderboard.entryCount && (
          <div className="text-center mt-lg">
            <Button variant="outline" className="inline-flex items-center space-x-sm">
              <span>View All {leaderboard.entryCount} Entries</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
