import React, { useState } from 'react';
import { PROMPTS } from '../constants';
import { Copy, Check, Sparkles } from 'lucide-react';

export const Bonus: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
             <Sparkles className="w-4 h-4" /> Bonus
          </div>
          <h2 className="font-serif text-3xl font-bold text-gray-900">Bộ Prompt AI "Thần Thánh"</h2>
          <p className="text-gray-600 mt-2">Copy và dán ngay vào ChatGPT để thấy phép màu.</p>
        </div>

        <div className="grid gap-6">
          {PROMPTS.map((prompt, index) => (
            <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">{prompt.title}</h3>
                <button 
                  onClick={() => handleCopy(prompt.content, index)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    copiedIndex === index 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {copiedIndex === index ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedIndex === index ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 font-mono text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                {prompt.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
