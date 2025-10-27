'use client';

import { CheckCircleIcon, ClockIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface SignalCardProps {
  signal: {
    id: string;
    name: string;
    description: string;
    source: string;
    impactScore: number;
    status: 'proposed' | 'validated' | 'rejected';
    proposer: string;
    timestamp: number;
  };
  onValidate?: () => void;
  onReject?: () => void;
}

export function SignalCard({ signal, onValidate, onReject }: SignalCardProps) {
  const statusConfig = {
    proposed: {
      bg: 'bg-yellow-900',
      border: 'border-yellow-600',
      text: 'text-yellow-400',
      icon: ClockIcon,
      label: 'Proposed',
    },
    validated: {
      bg: 'bg-green-900',
      border: 'border-green-600',
      text: 'text-green-400',
      icon: CheckCircleIcon,
      label: 'Validated',
    },
    rejected: {
      bg: 'bg-red-900',
      border: 'border-red-600',
      text: 'text-red-400',
      icon: XCircleIcon,
      label: 'Rejected',
    },
  };

  const config = statusConfig[signal.status];
  const StatusIcon = config.icon;

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:border-purple-600 transition-all shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">{signal.name}</h3>
          <p className="text-gray-400 text-sm mb-3">{signal.description}</p>
        </div>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${config.bg} border ${config.border}`}>
          <StatusIcon className={`w-4 h-4 ${config.text}`} />
          <span className={`text-sm font-medium ${config.text}`}>{config.label}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Source:</span>
          <span className="text-white font-mono">{signal.source}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Impact Score:</span>
          <span className="text-purple-400 font-bold">{signal.impactScore}/100</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Proposer:</span>
          <span className="text-white font-mono text-xs">
            {signal.proposer.slice(0, 6)}...{signal.proposer.slice(-4)}
          </span>
        </div>
      </div>

      {signal.status === 'proposed' && (
        <div className="flex space-x-3 mt-4">
          <button
            onClick={onValidate}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all font-medium"
          >
            Validate
          </button>
          <button
            onClick={onReject}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all font-medium"
          >
            Reject
          </button>
        </div>
      )}

      {signal.status === 'validated' && (
        <button className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-all font-medium mt-4">
          Create Investment Pool
        </button>
      )}
    </div>
  );
}
