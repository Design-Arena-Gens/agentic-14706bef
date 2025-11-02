'use client';

import { useState } from 'react';
import { useTradingStore } from '@/lib/store';
import { Key, Cpu } from 'lucide-react';

export default function LLMConfig() {
  const { llmConfig, setLLMConfig } = useTradingStore();
  const [provider, setProvider] = useState<'openai' | 'anthropic' | 'custom'>(llmConfig?.provider || 'openai');
  const [apiKey, setApiKey] = useState(llmConfig?.apiKey || '');
  const [model, setModel] = useState(llmConfig?.model || '');
  const [endpoint, setEndpoint] = useState(llmConfig?.endpoint || '');

  const handleSave = () => {
    setLLMConfig({
      provider,
      apiKey,
      model: model || (provider === 'openai' ? 'gpt-4-turbo-preview' : 'claude-3-5-sonnet-20241022'),
      endpoint: provider === 'custom' ? endpoint : undefined
    });
  };

  return (
    <div className="bg-crypto-gray rounded-lg p-6 border border-crypto-border">
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="w-5 h-5 text-blue-400" />
        <h2 className="text-xl font-bold">LLM Configuration (BYOK)</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Provider</label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as any)}
            className="w-full bg-crypto-dark border border-crypto-border rounded px-3 py-2 text-white"
          >
            <option value="openai">OpenAI</option>
            <option value="anthropic">Anthropic (Claude)</option>
            <option value="custom">Custom Endpoint</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Key className="w-4 h-4" />
            API Key
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="w-full bg-crypto-dark border border-crypto-border rounded px-3 py-2 text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Model (optional)</label>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder={provider === 'openai' ? 'gpt-4-turbo-preview' : 'claude-3-5-sonnet-20241022'}
            className="w-full bg-crypto-dark border border-crypto-border rounded px-3 py-2 text-white"
          />
        </div>

        {provider === 'custom' && (
          <div>
            <label className="block text-sm font-medium mb-2">Custom Endpoint</label>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="https://api.example.com/v1/chat"
              className="w-full bg-crypto-dark border border-crypto-border rounded px-3 py-2 text-white"
            />
          </div>
        )}

        <button
          onClick={handleSave}
          disabled={!apiKey}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded transition-colors"
        >
          Save Configuration
        </button>

        {llmConfig && (
          <div className="text-sm text-green-400 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            LLM Configured ({llmConfig.provider})
          </div>
        )}
      </div>
    </div>
  );
}
