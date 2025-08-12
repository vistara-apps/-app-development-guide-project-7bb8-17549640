
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  useMiniKit,
  useOpenUrl,
  useClose,
  useNotification,
  usePrimaryButton
} from '@coinbase/onchainkit/minikit';
import { Trophy, Crown, Medal, Award, Share2, ArrowLeft, TrendingUp } from 'lucide-react';
import { AppShell } from '../../components/AppShell';

interface LeaderboardEntry {
  rank: number;
  userIdentifier: string;
  displayName: string;
  score: number;
  change: number;
}

const SAMPLE_ENTRIES: LeaderboardEntry[] = [
  { rank: 1, userIdentifier: '0x123...abc', displayName: 'alice.eth', score: 2340, change: 2 },
  { rank: 2, userIdentifier: '0x456...def', displayName: 'bob.base', score: 2156, change: -1 },
  { rank: 3, userIdentifier: '0x789...ghi', displayName: 'charlie.eth', score: 1987, change: 1 },
  { rank: 4, userIdentifier: '0xabc...123', displayName: 'diana.base', score: 1834, change: 0 },
  { rank: 5, userIdentifier: '0xdef...456', displayName: 'eve.eth', score: 1756, change: 3 },
  { rank: 6, userIdentifier: '0xghi...789', displayName: 'frank.base', score: 1623, change: -2 },
  { rank: 7, userIdentifier: '0xjkl...abc', displayName: 'grace.eth', score: 1589, change: 1 },
  { rank: 8, userIdentifier: '0xmno...def', displayName: 'henry.base', score: 1456, change: 0 },
];

export default function LeaderboardPage() {
  const params = useParams();
  const { setFrameReady, isFrameReady } = useMiniKit();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [leaderboardName, setLeaderboardName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const openUrl = useOpenUrl();
  const close = useClose();
  const sendNotification = useNotification();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  useEffect(() => {
    // Simulate loading leaderboard data
    const loadLeaderboard = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLeaderboardName('Top Base NFT Collectors');
      setEntries(SAMPLE_ENTRIES);
      setIsLoading(false);
    };

    loadLeaderboard();
  }, [params.id]);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: leaderboardName,
          text: `Check out this leaderboard on Rankr!`,
          url: window.location.href,
        });
      }
      await sendNotification({
        title: 'Leaderboard Shared! 📢',
        body: `You shared "${leaderboardName}"`
      });
    } catch (error) {
      console.log('Share failed:', error);
    }
  };

  usePrimaryButton(
    { text: 'Share Leaderboard' },
    handleShare
  );

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-text-secondary">#{rank}</span>;
    }
  };

  const getChangeIndicator = (change: number) => {
    if (change > 0) {
      return <span className="text-green-500 text-sm">↗ +{change}</span>;
    } else if (change < 0) {
      return <span className="text-red-500 text-sm">↘ {change}</span>;
    }
    return <span className="text-text-secondary text-sm">—</span>;
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="min-h-screen bg-bg flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-text-secondary">Loading leaderboard...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="bg-surface border-b border-border sticky top-0 z-40">
          <div className="max-w-screen-md mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => openUrl('/')}
                  className="p-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-heading text-text-primary">{leaderboardName}</h1>
                  <p className="text-sm text-text-secondary">Live rankings</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleShare}
                  className="share-button flex items-center space-x-1"
                >
                  <Share2 className="w-4 h-4" />
                  <span>SHARE</span>
                </button>
                <button
                  onClick={close}
                  className="text-text-secondary text-sm font-semibold hover:text-text-primary"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-screen-md mx-auto px-4 py-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="card text-center">
              <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-heading text-text-primary">{entries.length}</div>
              <div className="text-sm text-text-secondary">Total Participants</div>
            </div>
            <div className="card text-center">
              <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <div className="text-heading text-text-primary">{entries[0]?.score.toLocaleString()}</div>
              <div className="text-sm text-text-secondary">Top Score</div>
            </div>
          </div>

          {/* Leaderboard Entries */}
          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.userIdentifier}
                className={`leaderboard-row ${
                  entry.rank <= 3 ? 'bg-gradient-to-r from-surface to-primary/5 border-primary/20' : ''
                }`}
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex items-center justify-center w-10 h-10">
                    {getRankIcon(entry.rank)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-text-primary truncate">
                      {entry.displayName}
                    </div>
                    <div className="text-sm text-text-secondary truncate">
                      {entry.userIdentifier}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-heading text-text-primary">
                    {entry.score.toLocaleString()}
                  </div>
                  <div className="text-right">
                    {getChangeIndicator(entry.change)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Last Updated */}
          <div className="text-center mt-8 py-4">
            <div className="flex items-center justify-center space-x-2 text-text-secondary">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Last updated: Just now</span>
            </div>
          </div>
        </main>
      </div>
    </AppShell>
  );
}
