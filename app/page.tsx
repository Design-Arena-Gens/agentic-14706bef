'use client';

import { useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useTradingStore } from '@/lib/store';
import LLMConfig from '@/components/LLMConfig';
import TradingDashboard from '@/components/TradingDashboard';
import TradingControls from '@/components/TradingControls';
import { Brain, TrendingUp } from 'lucide-react';

export default function Home() {
  const { isConnected } = useAccount();
  const { setMarketData } = useTradingStore();

  useEffect(() => {
    // Load mock market data
    loadMarketData();

    // Update market data every 30 seconds
    const interval = setInterval(loadMarketData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadMarketData = () => {
    // In production, fetch from real APIs (CoinGecko, DeFi Llama, etc.)
    const mockData = [
      {
        token: 'WETH',
        price: 2245.67,
        change24h: 3.45,
        volume24h: 1234567890,
        marketCap: 270000000000
      },
      {
        token: 'USDC',
        price: 1.0,
        change24h: 0.01,
        volume24h: 987654321,
        marketCap: 32000000000
      },
      {
        token: 'UNI',
        price: 8.42,
        change24h: -2.15,
        volume24h: 123456789,
        marketCap: 5000000000
      },
      {
        token: 'LINK',
        price: 14.85,
        change24h: 5.67,
        volume24h: 234567890,
        marketCap: 8500000000
      },
      {
        token: 'AAVE',
        price: 95.32,
        change24h: 1.23,
        volume24h: 156789012,
        marketCap: 1400000000
      }
    ];

    setMarketData(mockData);
  };

  return (
    <main className="min-h-screen bg-crypto-dark">
      {/* Header */}
      <header className="bg-crypto-gray border-b border-crypto-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">LLM Trading Platform</h1>
                <p className="text-sm text-gray-400">AI-Powered Automated Trading</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Welcome to LLM Trading Platform</h2>
            <p className="text-gray-400 max-w-2xl mb-8">
              Connect your wallet to start automated trading powered by AI. Configure your own LLM API (BYOK)
              and let the AI analyze markets and execute profitable trades on DEXs like Uniswap.
            </p>
            <div className="bg-crypto-gray border border-crypto-border rounded-lg p-6 max-w-xl">
              <h3 className="font-bold mb-3">Features:</h3>
              <ul className="text-left text-sm text-gray-400 space-y-2">
                <li>✓ Bring Your Own Key (BYOK) - Use OpenAI, Anthropic, or custom LLM</li>
                <li>✓ Automated market analysis and trade execution</li>
                <li>✓ Web3 integration with MetaMask and WalletConnect</li>
                <li>✓ DEX trading on Uniswap with slippage protection</li>
                <li>✓ Risk management and profit optimization</li>
                <li>✓ Real-time trade tracking and analytics</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Configuration & Controls */}
            <div className="space-y-6">
              <LLMConfig />
              <TradingControls />
            </div>

            {/* Right Column - Dashboard */}
            <div className="lg:col-span-2">
              <TradingDashboard />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-crypto-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-400">
            <p className="mb-2">
              ⚠️ <strong>Risk Warning:</strong> Cryptocurrency trading carries high risk. Only trade with funds you can afford to lose.
            </p>
            <p>
              This platform is experimental. AI decisions are not financial advice. DYOR (Do Your Own Research).
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
