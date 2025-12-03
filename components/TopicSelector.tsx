import React, { useState } from 'react';
import { TopicSuggestion } from '../types';

interface TopicSelectorProps {
  suggestions: TopicSuggestion[];
  onSelect: (topic: string) => void;
  isLoading: boolean;
}

export const TopicSelector: React.FC<TopicSelectorProps> = ({ suggestions, onSelect, isLoading }) => {
  const [customTopic, setCustomTopic] = useState('');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTopic.trim()) {
      onSelect(customTopic);
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl h-full flex flex-col animate-fade-in">
      <div className="mb-6 border-b border-neutral-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-purple-500">💡</span> 다음 주제 선택
        </h3>
        <p className="text-neutral-400 text-sm mt-1">
          분석된 구조에 딱 맞는 추천 주제입니다. 하나를 선택하거나 직접 입력하세요.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6">
        
        {/* Suggested Topics List */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">AI 추천 주제</h4>
          {suggestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSelect(item.topic)}
              disabled={isLoading}
              className="w-full text-left p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-red-500/50 hover:bg-neutral-900 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-neutral-200 group-hover:text-red-400 transition-colors">
                  {item.topic}
                </span>
                <span className="bg-neutral-900 text-neutral-500 text-xs px-2 py-1 rounded border border-neutral-800">
                  추천 {idx + 1}
                </span>
              </div>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-400">
                {item.reason}
              </p>
            </button>
          ))}
        </div>

        {/* Custom Input */}
        <div>
           <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3">직접 입력</h4>
           <form onSubmit={handleCustomSubmit} className="flex gap-2">
             <input
               type="text"
               value={customTopic}
               onChange={(e) => setCustomTopic(e.target.value)}
               disabled={isLoading}
               placeholder="원하는 다른 주제가 있나요?"
               className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
             />
             <button
                type="submit"
                disabled={isLoading || !customTopic.trim()}
                className="bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-white px-4 py-2 rounded-xl font-medium transition-colors border border-neutral-700 whitespace-nowrap"
             >
               {isLoading ? '생성 중...' : '만들기'}
             </button>
           </form>
        </div>

      </div>

      {isLoading && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center z-10">
             <div className="w-10 h-10 border-4 border-neutral-600 border-t-purple-500 rounded-full animate-spin mb-4"></div>
             <p className="text-white font-medium animate-pulse">새로운 대본 작성 중...</p>
        </div>
      )}
    </div>
  );
};