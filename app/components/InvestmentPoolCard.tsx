'use client';

import { UsersIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface InvestmentPoolCardProps {
  pool: {
    id: string;
    name: string;
    description: string;
    signalName: string;
    targetCompanies: string[];
    totalStaked: string;
    sharePrice: string;
    status: 'open' | 'closed';
    manager: string;
  };
  onInvest?: () => void;
}

export function InvestmentPoolCard({ pool, onInvest }: InvestmentPoolCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:border-purple-600 transition-all shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">{pool.name}</h3>
          <p className="text-gray-400 text-sm mb-3">{pool.description}</p>
        </div>
        <div className={`px-3 py-1 rounded-lg ${pool.status === 'open' ? 'bg-green-900 border border-green-600' : 'bg-gray-700 border border-gray-600'}`}>
          <span className={`text-sm font-medium ${pool.status === 'open' ? 'text-green-400' : 'text-gray-400'}`}>
            {pool.status === 'open' ? 'Open' : 'Closed'}
          </span>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 mb-4 border border-gray-700">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span className="text-sm text-gray-400">Linked Signal:</span>
          <span className="text-white font-medium">{pool.signalName}</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {pool.targetCompanies.map((company, idx) => (
            <span key={idx} className="bg-purple-900 text-purple-300 px-3 py-1 rounded-lg text-xs font-medium border border-purple-700">
              {company}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900 rounded-lg p-3 border border-gray-700">
          <div className="flex items-center space-x-2 mb-1">
            <CurrencyDollarIcon className="w-4 h-4 text-green-400" />
            <span className="text-xs text-gray-400">Total Staked</span>
          </div>
          <p className="text-lg font-bold text-white">{pool.totalStaked} MON</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3 border border-gray-700">
          <div className="flex items-center space-x-2 mb-1">
            <UsersIcon className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-400">Share Price</span>
          </div>
          <p className="text-lg font-bold text-white">{pool.sharePrice} MON</p>
        </div>
      </div>

      <div className="text-xs text-gray-400 mb-4">
        <span>Manager: </span>
        <span className="text-white font-mono">
          {pool.manager.slice(0, 6)}...{pool.manager.slice(-4)}
        </span>
      </div>

      {pool.status === 'open' && (
        <button
          onClick={onInvest}
          className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-all font-medium shadow-lg"
        >
          Invest in Pool
        </button>
      )}
    </div>
  );
}
