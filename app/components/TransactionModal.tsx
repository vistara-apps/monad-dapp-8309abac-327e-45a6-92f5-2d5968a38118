'use client';

import { XMarkIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  status: 'pending' | 'success' | 'error';
  title: string;
  message: string;
  txHash?: string;
}

export default function TransactionModal({
  isOpen,
  onClose,
  status,
  title,
  message,
  txHash,
}: TransactionModalProps) {
  if (!isOpen) return null;

  const statusConfig = {
    pending: {
      icon: ExclamationCircleIcon,
      color: 'text-yellow-400',
      bg: 'bg-yellow-900',
      border: 'border-yellow-600',
    },
    success: {
      icon: CheckCircleIcon,
      color: 'text-green-400',
      bg: 'bg-green-900',
      border: 'border-green-600',
    },
    error: {
      icon: ExclamationCircleIcon,
      color: 'text-red-400',
      bg: 'bg-red-900',
      border: 'border-red-600',
    },
  };

  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg border border-gray-700 max-w-md w-full p-6 shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg ${config.bg} border ${config.border}`}>
            <StatusIcon className={`w-8 h-8 ${config.color}`} />
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{message}</p>

        {txHash && (
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-700 mb-4">
            <p className="text-gray-400 text-xs mb-1">Transaction Hash</p>
            <p className="text-white font-mono text-sm break-all">{txHash}</p>
            <a
              href={`https://explorer.monad.xyz/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block"
            >
              View on Explorer →
            </a>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
