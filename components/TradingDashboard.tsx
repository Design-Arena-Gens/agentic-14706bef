'use client';

import { useTradingStore } from '@/lib/store';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

export default function TradingDashboard() {
  const { trades, totalProfit, winRate, marketData } = useTradingStore();

  const recentTrades = trades.slice(0, 5);
  const successfulTrades = trades.filter(t => t.status === 'success').length;
  const failedTrades = trades.filter(t => t.status === 'failed').length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-crypto-gray rounded-lg p-4 border border-crypto-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Profit</p>
              <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-crypto-green' : 'text-crypto-red'}`}>
                {totalProfit >= 0 ? '+' : ''}{totalProfit.toFixed(4)} ETH
              </p>
            </div>
            <DollarSign className={`w-8 h-8 ${totalProfit >= 0 ? 'text-crypto-green' : 'text-crypto-red'}`} />
          </div>
        </div>

        <div className="bg-crypto-gray rounded-lg p-4 border border-crypto-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Win Rate</p>
              <p className="text-2xl font-bold text-blue-400">{winRate.toFixed(1)}%</p>
            </div>
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="bg-crypto-gray rounded-lg p-4 border border-crypto-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Successful</p>
              <p className="text-2xl font-bold text-crypto-green">{successfulTrades}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-crypto-green" />
          </div>
        </div>

        <div className="bg-crypto-gray rounded-lg p-4 border border-crypto-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Failed</p>
              <p className="text-2xl font-bold text-crypto-red">{failedTrades}</p>
            </div>
            <TrendingDown className="w-8 h-8 text-crypto-red" />
          </div>
        </div>
      </div>

      {/* Market Data */}
      <div className="bg-crypto-gray rounded-lg p-6 border border-crypto-border">
        <h3 className="text-lg font-bold mb-4">Market Overview</h3>
        <div className="space-y-2">
          {marketData.length === 0 ? (
            <p className="text-gray-400">No market data available</p>
          ) : (
            marketData.map((token) => (
              <div key={token.token} className="flex items-center justify-between py-2 border-b border-crypto-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center font-bold">
                    {token.token.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{token.token}</p>
                    <p className="text-sm text-gray-400">${(token.volume24h / 1e6).toFixed(2)}M volume</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">${token.price.toFixed(4)}</p>
                  <p className={`text-sm ${token.change24h >= 0 ? 'text-crypto-green' : 'text-crypto-red'}`}>
                    {token.change24h >= 0 ? '+' : ''}{token.change24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Trades */}
      <div className="bg-crypto-gray rounded-lg p-6 border border-crypto-border">
        <h3 className="text-lg font-bold mb-4">Recent Trades</h3>
        <div className="space-y-2">
          {recentTrades.length === 0 ? (
            <p className="text-gray-400">No trades yet</p>
          ) : (
            recentTrades.map((trade) => (
              <div key={trade.id} className="flex items-center justify-between py-3 border-b border-crypto-border">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      trade.type === 'buy' ? 'bg-crypto-green/20 text-crypto-green' : 'bg-crypto-red/20 text-crypto-red'
                    }`}>
                      {trade.type.toUpperCase()}
                    </span>
                    <span className="font-medium">{trade.tokenIn} → {trade.tokenOut}</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{trade.reason}</p>
                  {trade.txHash && (
                    <a
                      href={`https://etherscan.io/tx/${trade.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:underline"
                    >
                      View on Etherscan
                    </a>
                  )}
                </div>
                <div className="text-right">
                  <p className={`font-medium ${
                    trade.status === 'success' ? 'text-crypto-green' :
                    trade.status === 'failed' ? 'text-crypto-red' :
                    'text-yellow-400'
                  }`}>
                    {trade.status === 'success' && trade.profit !== undefined
                      ? `${trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(4)} ETH`
                      : trade.status.toUpperCase()
                    }
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(trade.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
