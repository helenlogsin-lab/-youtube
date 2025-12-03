import React from 'react';
import { ViralAnalysis } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';

interface AnalysisDisplayProps {
  analysis: ViralAnalysis;
}

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'];

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl h-full flex flex-col animate-fade-in">
      <div className="mb-6 border-b border-neutral-800 pb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-yellow-500">📊</span> 성공 요인 분석
        </h3>
        <p className="text-neutral-400 text-sm mt-1">이 영상이 떡상한 이유를 분석했습니다.</p>
      </div>

      <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
        {/* Engagement Score */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-center justify-between">
            <div>
                <span className="text-neutral-400 text-sm">예상 몰입도 점수</span>
                <div className="text-3xl font-black text-white">{analysis.engagementScore}<span className="text-lg text-neutral-600 font-normal">/100</span></div>
            </div>
            <div className="h-16 w-32">
                 {/* Simple visual bar for score */}
                 <div className="w-full h-full bg-neutral-900 rounded-lg overflow-hidden relative">
                    <div 
                        className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-red-600 to-yellow-500 transition-all duration-1000"
                        style={{ height: `${analysis.engagementScore}%` }}
                    />
                 </div>
            </div>
        </div>

        {/* Hook Strategy */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
          <h4 className="font-semibold text-red-400 mb-2 text-sm uppercase tracking-wider">🎣 훅 (Hook) 전략</h4>
          <p className="text-neutral-200 text-base leading-relaxed">{analysis.hookStrategy}</p>
        </div>

        {/* Structure Chart */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 h-64">
           <h4 className="font-semibold text-blue-400 mb-2 text-sm uppercase tracking-wider">📐 구조 비율</h4>
           <ResponsiveContainer width="100%" height="100%">
             <PieChart>
               <Pie
                 data={analysis.structureBreakdown}
                 cx="50%"
                 cy="50%"
                 innerRadius={40}
                 outerRadius={70}
                 paddingAngle={5}
                 dataKey="percentageOfDuration"
                 nameKey="sectionName"
               >
                 {analysis.structureBreakdown.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                 ))}
               </Pie>
               <Tooltip 
                contentStyle={{ backgroundColor: '#171717', border: '1px solid #404040', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
               />
             </PieChart>
           </ResponsiveContainer>
           <div className="flex flex-wrap gap-2 mt-2 justify-center">
                {analysis.structureBreakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1 text-xs text-neutral-400">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                        {item.sectionName}
                    </div>
                ))}
           </div>
        </div>

        {/* Retention Techniques */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
          <h4 className="font-semibold text-green-400 mb-3 text-sm uppercase tracking-wider">🔒 시청 지속 장치</h4>
          <ul className="space-y-2">
            {analysis.retentionTechniques.map((tech, idx) => (
              <li key={idx} className="flex items-start gap-2 text-neutral-300 text-sm">
                <span className="text-green-500 mt-1">✔</span>
                {tech}
              </li>
            ))}
          </ul>
        </div>
        
         {/* Pacing & Tone */}
         <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
          <h4 className="font-semibold text-purple-400 mb-2 text-sm uppercase tracking-wider">⚡ 페이스 & 감정선</h4>
          <div className="mb-2">
            <span className="text-xs text-neutral-500 block mb-1">속도감</span>
            <p className="text-neutral-300 text-sm">{analysis.pacingStyle}</p>
          </div>
          <div>
            <span className="text-xs text-neutral-500 block mb-1">감정 변화</span>
            <p className="text-neutral-300 text-sm">{analysis.emotionalArc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
