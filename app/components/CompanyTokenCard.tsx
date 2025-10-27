'use client';

import { ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

interface CompanyTokenCardProps {
  token: {
    id: string;
    companyName: string;
    ticker: string;
    currentValue: string;
    signalName: string;
    impactMultiplier: number;
  };
  onBuy?: () => void;
}

export function CompanyTokenCard({ token, onBuy }: CompanyTokenCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:border-purple-600 transition-all shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">{token.companyName}</h3>
          <p className="text-gray-400 font-mono text-sm">{token.ticker}</p>
        </div>
        <div className="bg-purple-900 px-3 py-1 rounded-lg border border-purple-600">
          <span className="text-purple-300 text-sm font-medium">{token.signalName}</span>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 mb-4 border border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Current Value</span>
          <div className="flex items-center space-x-2">
            <ArrowTrendingUpIcon className="w-5 h-5 text-green-400" />
            <span className="text-2xl font-bold text-white">{token.currentValue} MON</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-3 mb-4 border border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Signal Impact</span>
          <span className="text-purple-400 font-bold">{token.impactMultiplier}x</span>
        </div>
      </div>

      <button
        onClick={onBuy}
        className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-all font-medium shadow-lg"
      >
        Buy Token
      </button>
    </div>
  );
}
