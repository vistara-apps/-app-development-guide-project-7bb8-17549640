
'use client';

import { Trophy, Users, ExternalLink, Share2, TrendingUp } from 'lucide-react';
import { useOpenUrl, useNotification } from '@coinbase/onchainkit/minikit';

interface LeaderboardCardProps {
  leaderboard: {
    id: string;
    name: string;
    description: string;
    dataSource: string;
    entryCount: number;
    topEntry: {
      name: string;
      score: number;
    };
  };
  rank: number;
}

export function LeaderboardCard({ leaderboard, rank }: LeaderboardCardProps) {
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: leaderboard.name,
          text: leaderboard.description,
          url: `https://rankr.vercel.app/leaderboard/${leaderboard.id}`,
        });
      }
      await sendNotification({
        title: 'Leaderboard Shared! 📢',
        body: `You shared "${leaderboard.name}"`
      });
    } catch (error) {
      console.log('Share failed:', error);
    }
  };

  const handleView = () => {
    openUrl(`https://rankr.vercel.app/leaderboard/${leaderboard.id}`);
  };

  const getDataSourceIcon = (source: string) => {
    switch (source) {
      case 'farcaster':
        return '🟣';
      case 'airstack':
        return '⛓️';
      default:
        return '📊';
    }
  };

  return (
    <div className="card group cursor-pointer" onClick={handleView}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
            <span className="text-sm font-bold text-primary">#{rank}</span>
          </div>
          <div>
            <h3 className="text-heading text-text-primary group-hover:text-primary transition-colors duration-200">
              {leaderboard.name}
            </h3>
            <p className="text-sm text-text-secondary">{leaderboard.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getDataSourceIcon(leaderboard.dataSource)}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleShare();
            }}
            className="p-2 text-text-secondary hover:text-accent transition-colors duration-200"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-text-secondary mb-1">
            <Users className="w-4 h-4" />
            <span className="text-sm">Entries</span>
          </div>
          <div className="text-heading text-text-primary">{leaderboard.entryCount.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-text-secondary mb-1">
            <Trophy className="w-4 h-4" />
            <span className="text-sm">Leader</span>
          </div>
          <div className="text-sm font-medium text-text-primary truncate">{leaderboard.topEntry.name}</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-text-secondary mb-1">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Score</span>
          </div>
          <div className="text-heading text-text-primary">{leaderboard.topEntry.score.toLocaleString()}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-text-secondary">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <span className="text-sm">Live updates</span>
        </div>
        <div className="flex items-center space-x-1 text-primary group-hover:text-hover transition-colors duration-200">
          <span className="text-sm font-medium">View Details</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
