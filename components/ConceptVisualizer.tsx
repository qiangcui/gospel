
import React from 'react';
import { Category } from '../types';

interface ConceptVisualizerProps {
  level: number;
  category: Category;
}

export const ConceptVisualizer: React.FC<ConceptVisualizerProps> = ({ level, category }) => {
  const getVisual = () => {
    switch (level) {
      case 0: // 태초의 창조 (Big Bang / Light)
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-[#1e293b]">
             {/* Dark Void Background */}
             <rect width="400" height="200" fill="#0f172a" />
             
             {/* Burst of Light */}
             <g transform="translate(200, 100)">
                <circle r="30" fill="#fbbf24" />
                <circle r="15" fill="#ffffff" />
                
                {/* Rays */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <line 
                    key={deg}
                    x1="0" y1="0" x2="0" y2="-60" 
                    stroke="#fbbf24" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    transform={`rotate(${deg})`}
                    opacity="0.6"
                  />
                ))}
             </g>

             <text x="200" y="180" textAnchor="middle" fill="#fbbf24" fontSize="20" fontWeight="bold">"빛이 있으라"</text>
          </svg>
        );

      case 1: // 창조의 순서 (Sequence): 땅 -> 빛 -> 물 -> 녹색식물 -> 산소 -> 사람
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-blue-50">
             {/* Connection Line */}
             <path d="M 40 100 L 360 100" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="6 6" />
             
             {/* Step 1: Land (땅) */}
             <g transform="translate(40, 100)">
               <circle r="25" fill="#fffbeb" stroke="#a16207" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="24">⛰️</text>
               <text y="45" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="bold">땅</text>
             </g>

             {/* Step 2: Light (빛) */}
             <g transform="translate(104, 100)">
               <circle r="25" fill="#fffbeb" stroke="#fbbf24" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="24">☀️</text>
               <text y="45" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="bold">빛</text>
             </g>

             {/* Step 3: Water (물) */}
             <g transform="translate(168, 100)">
               <circle r="25" fill="#eff6ff" stroke="#3b82f6" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="24">💧</text>
               <text y="45" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="bold">물</text>
             </g>

             {/* Step 4: Plants (녹색식물) */}
             <g transform="translate(232, 100)">
               <circle r="25" fill="#f0fdf4" stroke="#22c55e" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="24">🌿</text>
               <text y="45" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="bold">식물</text>
             </g>

             {/* Step 5: Oxygen (산소) */}
             <g transform="translate(296, 100)">
               <circle r="25" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#64748b">O₂</text>
               <text y="45" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="bold">산소</text>
             </g>

             {/* Step 6: Human (사람) */}
             <g transform="translate(360, 100)">
               <circle r="28" fill="#eff6ff" stroke="#2563eb" strokeWidth="3" />
               <text y="5" textAnchor="middle" fontSize="26">👤</text>
               <text y="50" textAnchor="middle" fontSize="14" fill="#1e3a8a" fontWeight="bold">사람</text>
             </g>
          </svg>
        );

      case 2: // 아담과 하와 (Eden)
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-[#ecfdf5]">
             {/* Ground Hill */}
             <path d="M -20 200 Q 200 170 420 200 Z" fill="#4ade80" />
             
             {/* Tree Trunk */}
             <rect x="192" y="100" width="16" height="80" fill="#5D4037" />

             {/* Tree Foliage - Overlapping Circles */}
             <g opacity="0.95">
               {/* Left Cluster */}
               <circle cx="165" cy="85" r="45" fill="#22c55e" fillOpacity="0.8" />
               {/* Right Cluster */}
               <circle cx="235" cy="85" r="45" fill="#22c55e" fillOpacity="0.8" />
               {/* Top Center */}
               <circle cx="200" cy="65" r="50" fill="#16a34a" fillOpacity="0.9" />
             </g>

             {/* Text overlay on tree */}
             <text x="200" y="60" textAnchor="middle" fill="#064e3b" fontSize="18" fontWeight="bold">에덴 동산의 행복</text>

             {/* Figures */}
             {/* Eve (Pink) */}
             <g transform="translate(155, 145)">
               <circle cx="0" cy="0" r="10" fill="#fb7185" />
               <path d="M -10 12 Q -10 10 0 10 Q 10 10 10 12 V 35 H -10 Z" fill="#fb7185" />
             </g>

             {/* Adam (Blue) */}
             <g transform="translate(245, 145)">
               <circle cx="0" cy="0" r="10" fill="#60a5fa" />
               <path d="M -10 12 Q -10 10 0 10 Q 10 10 10 12 V 35 H -10 Z" fill="#60a5fa" />
             </g>
          </svg>
        );

      case 3: // 타락한 천사 (Fall) - Reverted to Initial Version
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-slate-100">
             {/* Heaven Top */}
             <rect x="0" y="0" width="400" height="60" fill="#dbeafe" />
             <text x="200" y="40" textAnchor="middle" fontSize="24">☁️ 천국 ☁️</text>

             {/* Arrow Down */}
             <defs>
               <marker id="arrowRed" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                 <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
               </marker>
             </defs>
             <path d="M 200 70 L 200 140" stroke="#ef4444" strokeWidth="4" markerEnd="url(#arrowRed)" />

             {/* Lucifer falling */}
             <text x="220" y="110" fontSize="18" fill="#ef4444" fontWeight="bold">교만으로 추방</text>

             {/* Hell Bottom */}
             <rect x="0" y="160" width="400" height="40" fill="#1e1e1e" />
             <path d="M0 160 L40 150 L80 160 L120 150 L160 160 L200 150 L240 160 L280 150 L320 160 L360 150 L400 160 V 200 H 0 Z" fill="#ef4444" opacity="0.5" />
          </svg>
        );

      case 4: // 지옥 (Hell) - Matching Reference
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-[#0f172a]">
             {/* Top Text */}
             <text x="200" y="45" textAnchor="middle" fill="#ef4444" fontSize="20" fontWeight="bold">영원한 형벌</text>

             {/* Flames (Geometric Triangles) */}
             <g opacity="0.9">
                 <polygon points="0,200 50,140 100,200" fill="#b91c1c" />
                 <polygon points="80,200 130,150 180,200" fill="#b91c1c" />
                 <polygon points="160,200 210,130 260,200" fill="#b91c1c" />
                 <polygon points="240,200 290,140 340,200" fill="#b91c1c" />
                 <polygon points="320,200 370,150 420,200" fill="#b91c1c" />
                 
                 {/* Foreground Lighter Flames */}
                 <polygon points="20,200 70,160 120,200" fill="#dc2626" opacity="0.7" />
                 <polygon points="100,200 150,170 200,200" fill="#dc2626" opacity="0.7" />
                 <polygon points="180,200 230,160 280,200" fill="#dc2626" opacity="0.7" />
                 <polygon points="260,200 310,170 360,200" fill="#dc2626" opacity="0.7" />
             </g>

             {/* Prison Grid */}
             <g stroke="#4b5563" strokeWidth="8" strokeLinecap="round">
                {/* Vertical */}
                <line x1="130" y1="55" x2="130" y2="160" />
                <line x1="200" y1="55" x2="200" y2="160" />
                <line x1="270" y1="55" x2="270" y2="160" />
                {/* Horizontal */}
                <line x1="110" y1="70" x2="290" y2="70" />
                <line x1="110" y1="140" x2="290" y2="140" />
             </g>

             {/* Sad Face behind bars */}
             <g transform="translate(200, 105)">
               <circle r="14" fill="#fca5a5" />
               <circle cx="-5" cy="-2" r="1.5" fill="#7f1d1d" />
               <circle cx="5" cy="-2" r="1.5" fill="#7f1d1d" />
               <path d="M -5 6 Q 0 3 5 6" stroke="#7f1d1d" strokeWidth="1.5" fill="none" />
             </g>
          </svg>
        );

      case 5: // 죄 (Barrier) - Matching Reference
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-slate-50">
             {/* Left Background (Life) */}
             <rect x="0" y="0" width="185" height="200" fill="#eff6ff" />
             {/* Right Background (Death) */}
             <rect x="215" y="0" width="185" height="200" fill="#fff1f2" />

             {/* Center Wall */}
             <rect x="185" y="25" width="30" height="150" fill="#1e293b" />
             <line x1="200" y1="25" x2="200" y2="175" stroke="#334155" strokeWidth="1" />
             <line x1="185" y1="60" x2="215" y2="60" stroke="#334155" strokeWidth="1" />
             <line x1="185" y1="100" x2="215" y2="100" stroke="#334155" strokeWidth="1" />
             <line x1="185" y1="140" x2="215" y2="140" stroke="#334155" strokeWidth="1" />

             {/* Center Circle 'Sin' */}
             <circle cx="200" cy="100" r="16" fill="#ef4444" stroke="white" strokeWidth="2" />
             <text x="200" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">죄</text>

             {/* Left Content */}
             <g transform="translate(90, 80)">
                <text x="0" y="10" textAnchor="middle" fontSize="36">🕊️</text>
                <text x="0" y="50" textAnchor="middle" fill="#2563eb" fontSize="20" fontWeight="bold">생명</text>
             </g>

             {/* Right Content */}
             <g transform="translate(310, 80)">
                {/* Silhouette Icon */}
                <path d="M -10 20 Q -15 25 -20 30 H 20 Q 15 25 10 20 V 15 Q 15 10 10 0 Q 0 -10 -10 0 Q -15 10 -10 15 Z" fill="#475569" transform="scale(0.8) translate(0, -10)" />
                <circle cx="0" cy="-5" r="9" fill="#475569" />
                <path d="M -16 25 Q 0 15 16 25 V 30 H -16 Z" fill="#475569" />
                
                <text x="0" y="50" textAnchor="middle" fill="#ef4444" fontSize="20" fontWeight="bold">사망</text>
             </g>
          </svg>
        );

      case 6: // 원죄 (Chains) - Matching Reference
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-[#f8fafc]">
             {/* Title */}
             <text x="200" y="50" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="bold">피할 수 없는 죄 (원죄)</text>

             {/* Chain Links Background */}
             <g stroke="#cbd5e1" strokeWidth="12" fill="none">
                 {/* Left Loop */}
                 <path d="M 60 100 Q 110 50 160 100 Q 110 150 60 100" />
                 {/* Center Loop */}
                 <path d="M 160 100 Q 210 50 260 100 Q 210 150 160 100" />
                 {/* Right Loop */}
                 <path d="M 260 100 Q 310 50 360 100 Q 310 150 260 100" />
             </g>

             {/* Red Dots (Nodes) */}
             <circle cx="160" cy="100" r="8" fill="#ef4444" />
             <circle cx="260" cy="100" r="8" fill="#ef4444" />
             <circle cx="360" cy="100" r="8" fill="#ef4444" />

             {/* Labels */}
             <text x="160" y="130" textAnchor="middle" fontSize="16" fill="#94a3b8">할아버지</text>
             <text x="260" y="130" textAnchor="middle" fontSize="16" fill="#94a3b8">아버지</text>
             <text x="360" y="130" textAnchor="middle" fontSize="18" fill="#64748b" fontWeight="bold">나</text>
          </svg>
        );

      case 7: // 구원 계획 (Gift/Manger)
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-blue-50">
             {/* Star of Bethlehem */}
             <path d="M 200 20 L 210 40 L 235 40 L 215 55 L 225 80 L 200 65 L 175 80 L 185 55 L 165 40 L 190 40 Z" fill="#fbbf24" />
             <line x1="200" y1="80" x2="200" y2="130" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 2" />

             {/* Manger / Gift */}
             <rect x="160" y="130" width="80" height="40" fill="#a16207" rx="4" /> {/* Manger Box */}
             <path d="M 160 130 Q 200 140 240 130" fill="#fcd34d" /> {/* Hay */}
             
             {/* Baby Jesus wrapped */}
             <ellipse cx="200" cy="125" rx="20" ry="10" fill="#ffffff" />
             <circle cx="200" cy="120" r="8" fill="#fcd34d" />

             <text x="200" y="190" textAnchor="middle" fill="#1e3a8a" fontWeight="bold" fontSize="18">하나님의 최고의 선물</text>
          </svg>
        );

      case 8: // 십자가 (The Bridge)
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-sky-100">
             {/* Left Cliff */}
             <path d="M 0 200 L 0 100 L 120 100 L 100 200 Z" fill="#34d399" />
             <text x="60" y="90" textAnchor="middle" fontSize="24">👤</text>

             {/* Right Cliff */}
             <path d="M 400 200 L 400 100 L 280 100 L 300 200 Z" fill="#60a5fa" />
             <text x="340" y="90" textAnchor="middle" fontSize="24">🕊️</text>

             {/* Abyss */}
             <rect x="100" y="150" width="200" height="50" fill="#1e293b" />
             <text x="200" y="180" textAnchor="middle" fill="#64748b" fontSize="16">죄의 구렁텅이</text>

             {/* The Cross Bridge */}
             <rect x="120" y="100" width="160" height="12" fill="#b91c1c" /> {/* Bridge deck */}
             <rect x="194" y="50" width="12" height="150" fill="#b91c1c" /> {/* Vertical post */}
             <rect x="170" y="80" width="60" height="12" fill="#b91c1c" /> {/* Horizontal arm */}

             <text x="200" y="40" textAnchor="middle" fill="#b91c1c" fontWeight="bold" fontSize="20">유일한 다리, 십자가</text>
          </svg>
        );

      case 9: // 성령 (Holy Spirit) - Matching Reference
        return (
          <svg viewBox="0 0 400 200" className="w-full h-full bg-[#fffbeb]">
             {/* Pink Heart Shape Container */}
             <path d="M 200 170 L 100 100 A 50 50 0 0 1 200 50 A 50 50 0 0 1 300 100 Z" fill="#ffe4e6" transform="scale(1.2) translate(-33, -10)" />
             
             {/* Custom Heart Top Cutout Logic to match reference */}
             {/* Drawing a custom heart-like shape that is open at top center */}
             <path d="M 80 80 Q 80 40 120 50 Q 150 60 160 80 L 200 160 L 240 80 Q 250 60 280 50 Q 320 40 320 80 Q 320 120 200 190 Q 80 120 80 80 Z" fill="#ffe4e6" stroke="none" />
             
             {/* Dashed Golden Rays */}
             <line x1="200" y1="120" x2="200" y2="70" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
             <line x1="200" y1="120" x2="160" y2="90" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
             <line x1="200" y1="120" x2="240" y2="90" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />

             {/* Dove Icon */}
             <g transform="translate(180, 85)">
                <text fontSize="40">🕊️</text>
             </g>

             <text x="200" y="140" textAnchor="middle" fill="#9a3412" fontWeight="bold" fontSize="18">내 마음 속 성령님</text>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-64 md:h-72 bg-white flex items-center justify-center overflow-hidden">
      {getVisual()}
    </div>
  );
};
