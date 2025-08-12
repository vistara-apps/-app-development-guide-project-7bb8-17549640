'use client'

interface Leaderboard {
  id: string
  name: string
  description: string
  dataSource: string
  metric: string
  createdAt: string
}

interface LeaderboardListProps {
  leaderboards: Leaderboard[]
  onViewLeaderboard: (leaderboard: Leaderboard) => void
  onCreateNew: () => void
}

export function LeaderboardList({ leaderboards, onViewLeaderboard, onCreateNew }: LeaderboardListProps) {
  const getDataSourceLabel = (source: string) => {
    return source === 'farcaster' ? 'Farcaster' : 'Onchain'
  }

  const getMetricLabel = (metric: string) => {
    const labels: Record<string, string> = {
      cast_count: 'Total Casts',
      follower_count: 'Followers',
      recent_activity: 'Recent Activity',
      mint_count: 'NFT Mints',
      token_transfers: 'Token Transfers',
      transaction_volume: 'Transaction Volume'
    }
    return labels[metric] || metric
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-text-primary">Your Leaderboards</h2>
        <button
          onClick={onCreateNew}
          className="btn-primary"
        >
          Create New
        </button>
      </div>

      {leaderboards.length === 0 ? (
        <div className="card text-center py-12">
          <h3 className="text-lg font-medium text-text-primary mb-2">No leaderboards yet</h3>
          <p className="text-text-secondary mb-6">Create your first leaderboard to get started</p>
          <button
            onClick={onCreateNew}
            className="btn-primary"
          >
            Create Your First Leaderboard
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {leaderboards.map((leaderboard) => (
            <div
              key={leaderboard.id}
              className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer"
              onClick={() => onViewLeaderboard(leaderboard)}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-text-primary">
                  {leaderboard.name}
                </h3>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  {getDataSourceLabel(leaderboard.dataSource)}
                </span>
              </div>
              
              <p className="text-text-secondary mb-3">
                {leaderboard.description}
              </p>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">
                  Metric: {getMetricLabel(leaderboard.metric)}
                </span>
                <span className="text-text-secondary">
                  Created: {leaderboard.createdAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
