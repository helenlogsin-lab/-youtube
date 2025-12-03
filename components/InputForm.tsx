import React, { useState } from 'react';
import { AppState } from '../types';

interface InputFormProps {
  onAnalyze: (transcript: string) => void;
  appState: AppState;
}

export const InputForm: React.FC<InputFormProps> = ({ onAnalyze, appState }) => {
  const [transcript, setTranscript] = useState('');

  const isLoading = appState === AppState.ANALYZING;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transcript.trim()) {
      onAnalyze(transcript);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-red-500">▶</span> 참고 대본 입력
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-2">
            떡상한 영상의 자막/대본 (영감을 받고 싶은 기존 대본)
          </label>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            disabled={isLoading}
            className="w-full h-48 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-neutral-200 placeholder-neutral-600 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none resize-none transition-all"
            placeholder="여기에 참고할 대본을 붙여넣으세요... AI가 구조를 분석하고 새로운 주제를 제안합니다."
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !transcript}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2
            ${isLoading || !transcript 
              ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-900/20 transform hover:-translate-y-1'
            }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              대본 분석 중...
            </>
          ) : (
            '✨ 새 대본 생성하기'
          )}
        </button>
      </form>
    </div>
  );
};