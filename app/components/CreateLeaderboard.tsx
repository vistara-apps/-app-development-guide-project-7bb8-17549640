
'use client'

import { useState } from 'react'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Select } from './ui/Select'
import { Settings, Database, TrendingUp } from 'lucide-react'

interface CreateLeaderboardProps {
  onSuccess: () => void
}

export function CreateLeaderboard({ onSuccess }: CreateLeaderboardProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dataSource: '',
    metric: '',
    timeframe: ''
  })
  const [isCreating, setIsCreating] = useState(false)

  const dataSourceOptions = [
    { value: 'farcaster', label: 'Farcaster (Social Activity)' },
    { value: 'airstack', label: 'Airstack (Onchain Data)' }
  ]

  const metricOptions = {
    farcaster: [
      { value: 'cast_count', label: 'Total Casts' },
      { value: 'likes_received', label: 'Likes Received' },
      { value: 'followers_count', label: 'Follower Count' }
    ],
    airstack: [
      { value: 'nft_mints', label: 'NFT Mints' },
      { value: 'token_transfers', label: 'Token Transfer Volume' },
      { value: 'contract_interactions', label: 'Contract Interactions' }
    ]
  }

  const timeframeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: 'all', label: 'All Time' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.dataSource || !formData.metric) return

    setIsCreating(true)
    
    // Simulate leaderboard creation and payment
    setTimeout(() => {
      console.log('Creating leaderboard:', formData)
      // In real app: call Supabase API, initiate Privy payment
      setIsCreating(false)
      onSuccess()
    }, 2000)
  }

  return (
    <div className="space-y-lg animate-slide-up">
      <div className="text-center mb-xl">
        <Settings className="w-12 h-12 text-accent mx-auto mb-md" />
        <h2 className="text-xl font-semibold text-text-primary mb-md">Create New Leaderboard</h2>
        <p className="text-text-secondary">
          Define your ranking criteria and start tracking community performance
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-lg">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-md">
              Leaderboard Name
            </label>
            <Input
              placeholder="e.g., Top Casters This Week"
              value={formData.name}
              onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-md">
              Description
            </label>
            <Input
              placeholder="Brief description of what this leaderboard tracks"
              value={formData.description}
              onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-md">
                <Database className="w-4 h-4 inline mr-sm" />
                Data Source
              </label>
              <Select
                options={dataSourceOptions}
                value={formData.dataSource}
                onChange={(value) => setFormData(prev => ({ ...prev, dataSource: value, metric: '' }))}
                placeholder="Choose data source"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-md">
                <TrendingUp className="w-4 h-4 inline mr-sm" />
                Ranking Metric
              </label>
              <Select
                options={formData.dataSource ? metricOptions[formData.dataSource as keyof typeof metricOptions] || [] : []}
                value={formData.metric}
                onChange={(value) => setFormData(prev => ({ ...prev, metric: value }))}
                placeholder="Select metric to rank by"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-md">
              Time Period
            </label>
            <Select
              options={timeframeOptions}
              value={formData.timeframe}
              onChange={(value) => setFormData(prev => ({ ...prev, timeframe: value }))}
              placeholder="Select time period"
            />
          </div>

          <div className="bg-accent/5 border border-accent/20 rounded-md p-lg">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-text-primary">Creation Fee</h4>
                <p className="text-sm text-text-secondary">One-time payment to create leaderboard</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">$1 USDC</div>
                <div className="text-xs text-text-secondary">on Base</div>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={!formData.name || !formData.dataSource || !formData.metric || isCreating}
            className="w-full"
          >
            {isCreating ? 'Creating Leaderboard...' : 'Create & Pay $1 USDC'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
