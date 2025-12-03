import React, { useState } from 'react';

interface ApiKeySettingsProps {
  apiKey: string;
  onSave: (apiKey: string) => void;
}

export const ApiKeySettings: React.FC<ApiKeySettingsProps> = ({ apiKey, onSave }) => {
  const [inputValue, setInputValue] = useState(apiKey);
  const [isEditing, setIsEditing] = useState(!apiKey); // API Key가 없으면 편집 모드로 시작
  const [showKey, setShowKey] = useState(false);

  const handleSave = () => {
    if (inputValue.trim()) {
      onSave(inputValue.trim());
      setIsEditing(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setShowKey(true);
  };

  const handleCancel = () => {
    setInputValue(apiKey);
    setIsEditing(false);
    setShowKey(false);
  };

  const maskApiKey = (key: string) => {
    if (key.length <= 8) return key;
    return key.substring(0, 4) + '•'.repeat(key.length - 8) + key.substring(key.length - 4);
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-yellow-500">🔑</span>
          <h3 className="font-semibold text-white text-sm">API Key 설정</h3>
          {apiKey && !isEditing && (
            <span className="text-xs bg-green-900/30 text-green-400 px-2 py-0.5 rounded border border-green-800">
              등록됨
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!apiKey && !isEditing && (
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs bg-yellow-600 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              API Key 발급
            </a>
          )}
          {!isEditing && apiKey && (
            <button
              onClick={handleEdit}
              className="text-xs text-neutral-400 hover:text-white transition-colors"
            >
              수정
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Google AI API Key를 입력하세요 (브라우저에만 저장됩니다)"
              className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none pr-20"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              {showKey ? '숨기기' : '보기'}
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={!inputValue.trim()}
              className="flex-1 bg-yellow-600 hover:bg-yellow-500 disabled:bg-neutral-800 disabled:text-neutral-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              저장
            </button>
            {apiKey && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-sm transition-colors"
              >
                취소
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <p className="text-xs text-neutral-500 flex-1">
              💡 API Key는 브라우저에만 안전하게 저장되며, 서버로 전송되지 않습니다.
            </p>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400 px-3 py-1.5 rounded-lg border border-yellow-600/30 hover:border-yellow-600/50 transition-colors whitespace-nowrap flex items-center gap-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              API Key 발급
            </a>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <code className="flex-1 bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-xs text-neutral-400 font-mono">
            {maskApiKey(apiKey)}
          </code>
        </div>
      )}
    </div>
  );
};
