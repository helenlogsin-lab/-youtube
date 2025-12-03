import React from 'react';
import { GeneratedScript } from '../types';

interface ScriptDisplayProps {
  script: GeneratedScript;
}

export const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script }) => {
  const copyToClipboard = () => {
    const text = script.sections.map(s => `[${s.estimatedDuration}] ${s.sectionTitle}\n(화면: ${s.visualCue})\n내레이션: ${s.audioScript}\n`).join('\n');
    navigator.clipboard.writeText(text);
    alert('대본이 클립보드에 복사되었습니다!');
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl h-full flex flex-col animate-fade-in">
      <div className="mb-6 border-b border-neutral-800 pb-4 flex justify-between items-start">
        <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-red-500">🎬</span> 생성된 대본
            </h3>
            <h1 className="text-lg md:text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400 mt-2">
                {script.title}
            </h1>
        </div>
        <button 
            onClick={copyToClipboard}
            className="text-xs bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-3 py-1.5 rounded-lg transition-colors border border-neutral-700"
        >
            복사하기
        </button>
      </div>

      <div className="overflow-y-auto pr-2 custom-scrollbar space-y-6 flex-1">
        {/* Thumbnail Idea */}
        <div className="bg-gradient-to-r from-red-900/20 to-neutral-900 border border-red-900/30 p-4 rounded-xl">
            <h4 className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2">썸네일 아이디어</h4>
            <p className="text-neutral-200 text-sm font-medium">{script.thumbnailIdea}</p>
        </div>

        {/* Script Sections */}
        <div className="space-y-4">
            {script.sections.map((section, idx) => (
                <div key={idx} className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden">
                    <div className="bg-neutral-900/50 px-4 py-2 border-b border-neutral-800 flex justify-between items-center">
                        <span className="font-mono text-xs text-blue-400">{section.estimatedDuration}</span>
                        <span className="text-xs font-bold text-neutral-300 uppercase">{section.sectionTitle}</span>
                    </div>
                    <div className="p-4 grid gap-4 md:grid-cols-3">
                        <div className="md:col-span-1">
                            <span className="block text-xs text-neutral-500 mb-1">VISUAL (화면)</span>
                            <p className="text-xs text-neutral-400 italic bg-neutral-900 p-2 rounded border border-neutral-800">
                                {section.visualCue}
                            </p>
                        </div>
                        <div className="md:col-span-2">
                            <span className="block text-xs text-neutral-500 mb-1">AUDIO (내레이션)</span>
                            <p className="text-sm text-neutral-200 leading-relaxed font-medium">
                                {section.audioScript}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
