
'use client'

import { useMiniKit, useAddFrame, useOpenUrl, usePrimaryButton } from '@coinbase/onchainkit/minikit'
import { useEffect, useState } from 'react'
import { LeaderboardDashboard } from './components/LeaderboardDashboard'
import { CreateLeaderboard } from './components/CreateLeaderboard'
import { ViewLeaderboard } from './components/ViewLeaderboard'
import { AppShell } from './components/ui/AppShell'
import { Trophy, Plus } from 'lucide-react'

type ViewState = 'dashboard' | 'create' | 'view'

export default function Home() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [currentView, setCurrentView] = useState<ViewState>('dashboard')
  const [selectedLeaderboardId, setSelectedLeaderboardId] = useState<string | null>(null)
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  // Primary button configuration
  usePrimaryButton(
    { 
      text: currentView === 'dashboard' ? 'Create Leaderboard' : 'Back to Dashboard' 
    },
    () => {
      if (currentView === 'dashboard') {
        setCurrentView('create')
      } else {
        setCurrentView('dashboard')
        setSelectedLeaderboardId(null)
      }
    }
  )

  const handleAddFrame = async () => {
    const result = await addFrame()
    if (result) {
      console.log('Frame added:', result.url, result.token)
    }
  }

  const handleViewLeaderboard = (id: string) => {
    setSelectedLeaderboardId(id)
    setCurrentView('view')
  }

  const handleCreateSuccess = () => {
    setCurrentView('dashboard')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return <CreateLeaderboard onSuccess={handleCreateSuccess} />
      case 'view':
        return selectedLeaderboardId ? 
          <ViewLeaderboard leaderboardId={selectedLeaderboardId} /> :
          <LeaderboardDashboard onViewLeaderboard={handleViewLeaderboard} />
      default:
        return <LeaderboardDashboard onViewLeaderboard={handleViewLeaderboard} />
    }
  }

  return (
    <AppShell>
      <header className="flex justify-between items-center mb-xl">
        <div className="flex items-center space-x-md">
          <Trophy className="w-6 h-6 text-accent" />
          <h1 className="text-3xl font-bold text-text-primary">Rankr</h1>
        </div>
        
        <div className="flex items-center space-x-md">
          {currentView === 'dashboard' && (
            <button
              onClick={() => setCurrentView('create')}
              className="btn-outline flex items-center space-x-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          )}
          
          {context && !context.client.added && (
            <button
              onClick={handleAddFrame}
              className="bg-accent text-white px-md py-sm rounded text-sm hover:bg-accent/90 transition-colors"
            >
              Save Frame
            </button>
          )}
          
          <button
            onClick={() => openUrl('https://base.org')}
            className="text-primary text-sm font-semibold hover:text-primary/80 transition-colors"
          >
            Built on Base
          </button>
        </div>
      </header>

      <main className="animate-fade-in">
        {renderCurrentView()}
      </main>
    </AppShell>
  )
}
