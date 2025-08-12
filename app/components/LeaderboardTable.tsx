
'use client'

import { Trophy, Medal, Award } from 'lucide-react'

interface LeaderboardEntry {
  id: string
  rank: number
  userDisplayName: string
  userIdentifier: string
  score: number
}

interface LeaderboardTableProps {
  entries: LeaderboardEntry[]
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-orange-400" />
      default:
        return null
    }
  }

  const getRankBadgeColor = (rank: number) => {
    if (rank <= 3) return 'bg-accent text-white'
    if (rank <= 10) return 'bg-primary text-white'
    return 'bg-text-secondary text-white'
  }

  return (
    <div className="space-y-sm">
      <div className="hidden md:grid grid-cols-4 gap-lg text-sm font-medium text-text-secondary px-md py-sm border-b border-border">
        <div>Rank</div>
        <div>User</div>
        <div>Score</div>
        <div>Identifier</div>
      </div>

      {entries.map((entry, index) => (
        <div
          key={entry.id}
          className={`leaderboard-row ${index < 3 ? 'bg-accent/5' : ''}`}
        >
          <div className="flex items-center justify-between md:grid md:grid-cols-4 md:gap-lg">
            <div className="flex items-center space-x-md">
              <div className={`rank-badge ${getRankBadgeColor(entry.rank)}`}>
                {entry.rank}
              </div>
              {getRankIcon(entry.rank)}
            </div>

            <div className="md:flex md:flex-col">
              <div className="font-medium text-text-primary">
                {entry.userDisplayName}
              </div>
              <div className="md:hidden text-sm text-text-secondary">
                {entry.userIdentifier}
              </div>
            </div>

            <div className="score-display text-lg md:text-base">
              {entry.score.toLocaleString()}
            </div>

            <div className="hidden md:block text-sm text-text-secondary font-mono">
              {entry.userIdentifier}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
