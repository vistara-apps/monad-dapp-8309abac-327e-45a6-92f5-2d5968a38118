'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { SignalCard } from './components/SignalCard';
import { InvestmentPoolCard } from './components/InvestmentPoolCard';
import { CompanyTokenCard } from './components/CompanyTokenCard';
import { ProposeSignalModal } from './components/ProposeSignalModal';
import { 
  ChartBarIcon, 
  CurrencyDollarIcon, 
  LightBulbIcon,
  PlusCircleIcon 
} from '@heroicons/react/24/outline';

export default function Page() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'signals' | 'pools' | 'tokens'>('signals');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock data
  const mockSignals = [
    {
      id: '1',
      name: 'B402 Flight Data',
      description: 'Real-time flight performance metrics affecting airline operational efficiency',
      source: 'B402 API',
      impactScore: 87,
      status: 'validated' as const,
      proposer: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      timestamp: Date.now(),
    },
    {
      id: '2',
      name: 'Retail Foot Traffic',
      description: 'Store visit patterns correlated with quarterly revenue performance',
      source: 'Retail Analytics API',
      impactScore: 72,
      status: 'proposed' as const,
      proposer: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
      timestamp: Date.now(),
    },
  ];

  const mockPools = [
    {
      id: '1',
      name: 'Aviation Performance Pool',
      description: 'Investment pool tracking airline performance based on B402 flight data',
      signalName: 'B402 Flight Data',
      targetCompanies: ['Vistara', 'IndiGo', 'Air India'],
      totalStaked: '12,450',
      sharePrice: '1.25',
      status: 'open' as const,
      manager: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    },
    {
      id: '2',
      name: 'Retail Excellence Fund',
      description: 'Diversified retail investment based on foot traffic signals',
      signalName: 'Retail Foot Traffic',
      targetCompanies: ['Zara', 'H&M', 'Uniqlo'],
      totalStaked: '8,920',
      sharePrice: '0.95',
      status: 'open' as const,
      manager: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    },
  ];

  const mockTokens = [
    {
      id: '1',
      companyName: 'Vistara Airlines',
      ticker: 'VSTR',
      currentValue: '24.50',
      signalName: 'B402',
      impactMultiplier: 1.8,
    },
    {
      id: '2',
      companyName: 'Zara Fashion',
      ticker: 'ZARA',
      currentValue: '156.20',
      signalName: 'Foot Traffic',
      impactMultiplier: 2.1,
    },
  ];

  const handleProposeSignal = (data: any) => {
    console.log('Proposing signal:', data);
    // Here you would call your smart contract
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-gray-800 rounded-full p-6 mb-6 border border-gray-700">
              <ChartBarIcon className="w-16 h-16 text-purple-500" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Welcome to SignalStake
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mb-8">
              Invest in tokenized assets based on real-world signals. Connect your wallet to explore investment opportunities driven by verifiable data.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <LightBulbIcon className="w-8 h-8 text-purple-500 mb-3" />
                <h3 className="text-white font-bold mb-2">Discover Signals</h3>
                <p className="text-gray-400 text-sm">
                  Explore and validate investment signals based on real-world data
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <CurrencyDollarIcon className="w-8 h-8 text-green-500 mb-3" />
                <h3 className="text-white font-bold mb-2">Join Pools</h3>
                <p className="text-gray-400 text-sm">
                  Invest collectively in curated pools targeting specific companies
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <ChartBarIcon className="w-8 h-8 text-blue-500 mb-3" />
                <h3 className="text-white font-bold mb-2">Trade Tokens</h3>
                <p className="text-gray-400 text-sm">
                  Buy tokenized company assets linked to performance signals
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div className="flex space-x-4">
                <button
                  onClick={() => setActiveTab('signals')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === 'signals'
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Signals
                </button>
                <button
                  onClick={() => setActiveTab('pools')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === 'pools'
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Investment Pools
                </button>
                <button
                  onClick={() => setActiveTab('tokens')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === 'tokens'
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Company Tokens
                </button>
              </div>

              {activeTab === 'signals' && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-all shadow-lg"
                >
                  <PlusCircleIcon className="w-5 h-5" />
                  <span className="font-medium">Propose Signal</span>
                </button>
              )}
            </div>

            {activeTab === 'signals' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockSignals.map((signal) => (
                  <SignalCard
                    key={signal.id}
                    signal={signal}
                    onValidate={() => console.log('Validate', signal.id)}
                    onReject={() => console.log('Reject', signal.id)}
                  />
                ))}
              </div>
            )}

            {activeTab === 'pools' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPools.map((pool) => (
                  <InvestmentPoolCard
                    key={pool.id}
                    pool={pool}
                    onInvest={() => console.log('Invest in', pool.id)}
                  />
                ))}
              </div>
            )}

            {activeTab === 'tokens' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockTokens.map((token) => (
                  <CompanyTokenCard
                    key={token.id}
                    token={token}
                    onBuy={() => console.log('Buy', token.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <ProposeSignalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleProposeSignal}
      />
    </div>
  );
}
