
'use client';

import { useState } from 'react';
import { X, Database, MessageSquare, Zap, DollarSign } from 'lucide-react';
import { useNotification } from '@coinbase/onchainkit/minikit';

interface CreateLeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateLeaderboardModal({ isOpen, onClose }: CreateLeaderboardModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dataSource: '',
    rankingMetric: '',
    parameters: ''
  });
  const [isCreating, setIsCreating] = useState(false);
  const sendNotification = useNotification();

  const dataSourceOptions = [
    {
      id: 'farcaster',
      name: 'Farcaster',
      description: 'Social activity data',
      icon: <MessageSquare className="w-5 h-5" />,
      metrics: ['Cast Count', 'Follower Count', 'Engagement Score']
    },
    {
      id: 'airstack',
      name: 'Airstack',
      description: 'On-chain activity data',
      icon: <Database className="w-5 h-5" />,
      metrics: ['NFT Mints', 'Token Transfers', 'Transaction Count', 'Wallet Balance']
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateLeaderboard = async () => {
    if (!formData.name || !formData.dataSource || !formData.rankingMetric) {
      return;
    }

    setIsCreating(true);
    
    try {
      // Simulate API call and payment
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await sendNotification({
        title: 'Leaderboard Created! 🎉',
        body: `"${formData.name}" is now live and tracking data`
      });
      
      onClose();
      setFormData({
        name: '',
        description: '',
        dataSource: '',
        rankingMetric: '',
        parameters: ''
      });
    } catch (error) {
      console.error('Failed to create leaderboard:', error);
    } finally {
      setIsCreating(false);
    }
  };

  if (!isOpen) return null;

  const selectedDataSource = dataSourceOptions.find(ds => ds.id === formData.dataSource);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-heading text-text-primary">Create Leaderboard</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Leaderboard Name
            </label>
            <input
              type="text"
              placeholder="e.g., Top Base NFT Collectors"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full input-field"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              placeholder="Brief description of what this leaderboard tracks"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full input-field h-20 resize-none"
            />
          </div>

          {/* Data Source */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Data Source
            </label>
            <div className="space-y-2">
              {dataSourceOptions.map((source) => (
                <button
                  key={source.id}
                  onClick={() => handleInputChange('dataSource', source.id)}
                  className={`w-full p-4 rounded-md border transition-all duration-200 text-left ${
                    formData.dataSource === source.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`${formData.dataSource === source.id ? 'text-primary' : 'text-text-secondary'}`}>
                      {source.icon}
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{source.name}</div>
                      <div className="text-sm text-text-secondary">{source.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Ranking Metric */}
          {selectedDataSource && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Ranking Metric
              </label>
              <select
                value={formData.rankingMetric}
                onChange={(e) => handleInputChange('rankingMetric', e.target.value)}
                className="w-full select-field"
              >
                <option value="">Select metric...</option>
                {selectedDataSource.metrics.map((metric) => (
                  <option key={metric} value={metric.toLowerCase().replace(/\s+/g, '_')}>
                    {metric}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Parameters */}
          {formData.rankingMetric && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Parameters (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., collection address, time period"
                value={formData.parameters}
                onChange={(e) => handleInputChange('parameters', e.target.value)}
                className="w-full input-field"
              />
              <p className="text-xs text-text-secondary mt-1">
                Additional filters or constraints for your leaderboard
              </p>
            </div>
          )}

          {/* Pricing */}
          <div className="bg-primary/5 rounded-md p-4 border border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="font-medium text-text-primary">Pricing</span>
            </div>
            <p className="text-sm text-text-secondary">
              One-time creation fee: <span className="font-semibold text-primary">$1 USDC</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <button
            onClick={onClose}
            className="btn-secondary"
            disabled={isCreating}
          >
            Cancel
          </button>
          <button
            onClick={handleCreateLeaderboard}
            disabled={!formData.name || !formData.dataSource || !formData.rankingMetric || isCreating}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCreating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Create & Pay $1</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
