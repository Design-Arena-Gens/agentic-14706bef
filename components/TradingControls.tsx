'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useTradingStore } from '@/lib/store';
import { TradingEngine } from '@/lib/trading-engine';
import { ethers } from 'ethers';
import { Play, Square, AlertTriangle, Zap } from 'lucide-react';

export default function TradingControls() {
  const { address, isConnected } = useAccount();
  const { llmConfig, isTrading, setIsTrading } = useTradingStore();
  const [engine, setEngine] = useState<TradingEngine | null>(null);
  const [balance, setBalance] = useState<string>('0');

  useEffect(() => {
    if (isConnected && address) {
      loadBalance();
    }
  }, [isConnected, address]);

  const loadBalance = async () => {
    if (!window.ethereum) return;

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(address!);
      setBalance(ethers.formatEther(balance));
    } catch (error) {
      console.error('Failed to load balance:', error);
    }
  };

  const handleStartTrading = async () => {
    if (!llmConfig) {
      alert('Please configure your LLM API first');
      return;
    }

    if (!window.ethereum) {
      alert('Please install MetaMask');
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const tradingEngine = new TradingEngine(llmConfig, provider);
      await tradingEngine.initialize();

      setEngine(tradingEngine);
      tradingEngine.start();
      setIsTrading(true);
    } catch (error) {
      console.error('Failed to start trading:', error);
      alert('Failed to start trading engine');
    }
  };

  const handleStopTrading = () => {
    if (engine) {
      engine.stop();
      setIsTrading(false);
    }
  };

  return (
    <div className="bg-crypto-gray rounded-lg p-6 border border-crypto-border">
      <h2 className="text-xl font-bold mb-4">Trading Controls</h2>

      <div className="space-y-4">
        {/* Connection Status */}
        <div className="flex items-center justify-between p-3 bg-crypto-dark rounded">
          <span className="text-sm">Wallet Status</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-crypto-green' : 'bg-gray-500'}`}></div>
            <span className="text-sm font-medium">
              {isConnected ? `${balance.slice(0, 8)} ETH` : 'Not Connected'}
            </span>
          </div>
        </div>

        {/* LLM Status */}
        <div className="flex items-center justify-between p-3 bg-crypto-dark rounded">
          <span className="text-sm">LLM Status</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${llmConfig ? 'bg-crypto-green' : 'bg-gray-500'}`}></div>
            <span className="text-sm font-medium">
              {llmConfig ? llmConfig.provider : 'Not Configured'}
            </span>
          </div>
        </div>

        {/* Trading Status */}
        <div className="flex items-center justify-between p-3 bg-crypto-dark rounded">
          <span className="text-sm">Trading Status</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isTrading ? 'bg-crypto-green animate-pulse' : 'bg-gray-500'}`}></div>
            <span className="text-sm font-medium">
              {isTrading ? 'Active' : 'Stopped'}
            </span>
          </div>
        </div>

        {/* Warning */}
        {isConnected && llmConfig && (
          <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-500">
              <p className="font-medium mb-1">High-Risk Trading</p>
              <p className="text-xs opacity-90">
                Automated trading carries significant risk. Only use funds you can afford to lose.
                The AI will attempt to maximize profit but cannot guarantee success.
              </p>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex gap-3">
          {!isTrading ? (
            <button
              onClick={handleStartTrading}
              disabled={!isConnected || !llmConfig}
              className="flex-1 bg-crypto-green hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded transition-colors flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Trading
            </button>
          ) : (
            <button
              onClick={handleStopTrading}
              className="flex-1 bg-crypto-red hover:bg-red-600 text-white font-medium py-3 px-4 rounded transition-colors flex items-center justify-center gap-2"
            >
              <Square className="w-5 h-5" />
              Stop Trading
            </button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-crypto-border">
          <p className="text-sm font-medium mb-2">Quick Actions</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={loadBalance}
              disabled={!isConnected}
              className="bg-crypto-dark hover:bg-crypto-border disabled:opacity-50 text-sm py-2 px-3 rounded transition-colors"
            >
              <Zap className="w-4 h-4 inline mr-1" />
              Refresh Balance
            </button>
            <button
              onClick={() => window.open('https://app.uniswap.org', '_blank')}
              className="bg-crypto-dark hover:bg-crypto-border text-sm py-2 px-3 rounded transition-colors"
            >
              Open Uniswap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
