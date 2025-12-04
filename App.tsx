import React, { useState, useEffect } from 'react';
import { InputForm } from './components/InputForm';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { ScriptDisplay } from './components/ScriptDisplay';
import { TopicSelector } from './components/TopicSelector';
import { ApiKeySettings } from './components/ApiKeySettings';
import { analyzeViralTranscript, generateNewScript } from './services/geminiService';
import { AppState, ViralAnalysis, GeneratedScript } from './types';
import { loadSavedData, saveData, loadApiKey, saveApiKey } from './utils/localStorage';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [analysis, setAnalysis] = useState<ViralAnalysis | null>(null);
  const [script, setScript] = useState<GeneratedScript | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string>('');

  // 초기 로딩: localStorage에서 API Key와 저장된 대본 복원
  useEffect(() => {
    const savedApiKey = loadApiKey();
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }

    const savedData = loadSavedData();
    if (savedData && (savedData.analysis || savedData.script)) {
      setAnalysis(savedData.analysis);
      setScript(savedData.script);
      
      // 저장된 데이터가 있으면 적절한 상태로 설정
      if (savedData.script) {
        setAppState(AppState.COMPLETED);
      } else if (savedData.analysis) {
        setAppState(AppState.TOPIC_SELECTION);
      }
    }
  }, []);

  // 데이터가 변경될 때마다 자동 저장
  useEffect(() => {
    if (analysis || script) {
      saveData({
        analysis,
        script,
        lastUpdated: Date.now()
      });
    }
  }, [analysis, script]);

  // API Key 저장 핸들러
  const handleSaveApiKey = (newApiKey: string) => {
    setApiKey(newApiKey);
    saveApiKey(newApiKey);
  };

  // Step 1: Analyze Transcript
  const handleAnalyze = async (transcript: string) => {
    if (!apiKey) {
      setError('API Key를 먼저 설정해주세요.');
      setAppState(AppState.ERROR);
      return;
    }

    try {
      setError(null);
      setAnalysis(null);
      setScript(null);
      setAppState(AppState.ANALYZING);
      
      const analysisResult = await analyzeViralTranscript(transcript, apiKey);
      setAnalysis(analysisResult);
      
      // Move to Topic Selection step
      setAppState(AppState.TOPIC_SELECTION);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "분석 중 오류가 발생했습니다.");
      setAppState(AppState.ERROR);
    }
  };

  // Step 2: Generate Script with Selected Topic
  const handleGenerateScript = async (topic: string) => {
    if (!analysis) return;
    if (!apiKey) {
      setError('API Key를 먼저 설정해주세요.');
      setAppState(AppState.ERROR);
      return;
    }
    
    try {
      setAppState(AppState.GENERATING);
      const scriptResult = await generateNewScript(topic, analysis, apiKey);
      setScript(scriptResult);
      setAppState(AppState.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "대본 생성 중 오류가 발생했습니다.");
      // Go back to topic selection if generation fails
      setAppState(AppState.TOPIC_SELECTION);
    }
  };

  const reset = () => {
    setAppState(AppState.IDLE);
    setAnalysis(null);
    setScript(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-black text-neutral-200 selection:bg-red-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-neutral-900 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
            <span className="font-bold text-xl tracking-tight text-white">ViralScript<span className="text-red-500">.AI</span></span>
          </div>
          <nav>
            <a href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Documentation</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Hero Section (Only visible when Idle) */}
        {appState === AppState.IDLE && (
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
              떡상한 영상의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">DNA를 복제하세요.</span>
            </h1>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-10">
              잘 터진 영상의 대본을 넣으세요. AI가 그 영상의 성공 공식을 분석하고, 
              가장 효과적인 주제 추천부터 맞춤 대본 작성까지 해드립니다.
            </p>
          </div>
        )}

        {/* API Key Settings (Visible in IDLE state only when no API key) */}
        {appState === AppState.IDLE && !apiKey && (
          <div className="max-w-2xl mx-auto mb-6">
            <ApiKeySettings apiKey={apiKey} onSave={handleSaveApiKey} />
          </div>
        )}

        {/* Input Section */}
        {appState === AppState.IDLE && (
          <InputForm onAnalyze={handleAnalyze} appState={appState} />
        )}

        {/* 저장된 이전 대본 표시 (IDLE 상태에서만) */}
        {appState === AppState.IDLE && (analysis || script) && (
          <div className="max-w-2xl mx-auto mt-12">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-blue-500">📁</span>
                  <h3 className="font-semibold text-white">이전에 생성한 대본</h3>
                </div>
                <button
                  onClick={() => {
                    if (script) {
                      setAppState(AppState.COMPLETED);
                    } else if (analysis) {
                      setAppState(AppState.TOPIC_SELECTION);
                    }
                  }}
                  className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  불러오기
                </button>
              </div>
              {script && (
                <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                  <p className="text-neutral-300 font-medium mb-2">{script.title}</p>
                  <p className="text-xs text-neutral-500">
                    {script.sections.length}개 섹션 • 저장됨
                  </p>
                </div>
              )}
              {!script && analysis && (
                <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                  <p className="text-neutral-300 font-medium mb-2">분석 완료된 데이터</p>
                  <p className="text-xs text-neutral-500">
                    주제 선택 단계에서 중단됨 • {analysis.suggestedTopics.length}개 추천 주제
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analysis Loading State (Full Screen Centered) */}
        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-4 border-neutral-800 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-red-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">대본 분석 중...</h2>
            <p className="text-neutral-500">AI가 영상의 성공 요인을 파악하고 새로운 주제를 생성하고 있습니다.</p>
          </div>
        )}

        {/* Error State */}
        {appState === AppState.ERROR && (
          <div className="text-center py-20">
            <div className="bg-red-900/20 border border-red-900 text-red-200 p-6 rounded-xl max-w-md mx-auto">
              <h3 className="font-bold text-lg mb-2">오류가 발생했습니다</h3>
              <p>{error}</p>
              <button 
                onClick={reset}
                className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                처음부터 다시하기
              </button>
            </div>
          </div>
        )}

        {/* Two-Column Layout for Topic Selection & Completed states */}
        {(appState === AppState.TOPIC_SELECTION || appState === AppState.GENERATING || appState === AppState.COMPLETED) && analysis && (
          <div className="grid lg:grid-cols-2 gap-8 h-[calc(100vh-140px)] min-h-[600px]">
            
            {/* Left Column: Analysis (Always visible) */}
            <AnalysisDisplay analysis={analysis} />
            
            {/* Right Column: Topic Selector OR Script Display */}
            {appState === AppState.COMPLETED && script ? (
              <ScriptDisplay script={script} />
            ) : (
              <TopicSelector 
                suggestions={analysis.suggestedTopics} 
                onSelect={handleGenerateScript}
                isLoading={appState === AppState.GENERATING}
              />
            )}
          </div>
        )}

        {/* Bottom Reset Button for Completed State */}
        {appState === AppState.COMPLETED && (
             <div className="mt-8 flex justify-center">
                 <button 
                    onClick={() => setAppState(AppState.TOPIC_SELECTION)}
                    className="px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white rounded-full font-medium transition-colors flex items-center gap-2"
                 >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                    다른 주제로 다시 만들기
                 </button>
             </div>
        )}
      </main>
    </div>
  );
}