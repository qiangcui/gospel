
import React, { useMemo, useRef, useEffect, useState, useLayoutEffect } from 'react';
import { DiagramNode, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { ConceptVisualizer } from './ConceptVisualizer';
import { 
  X, MousePointerClick, ChevronDown, Undo, 
  Sparkles, Leaf, Users, CloudLightning, Flame, Ban, Link, Gift, Heart, Bird 
} from 'lucide-react';

interface TreeDiagramProps {
  data: DiagramNode;
  targetLevel?: number; // Prop to control level from parent
  selectedCategory?: Category | 'all'; // Filter prop
  onLevelChange?: (level: number) => void; // Callback when level changes internally
}

// Icon Mapping
const ICON_MAP: Record<string, React.FC<any>> = {
  Sparkles, Leaf, Users, CloudLightning, Flame, Ban, Link, Gift, Heart, Bird
};

// Fixed positions grid
const NODE_POSITIONS: Record<number, { col: number; row: number }> = {
  0: { col: 0, row: 0 },  // 태초의 창조
  1: { col: -1, row: 1 }, // 창조의 순서
  2: { col: -1, row: 2 }, // 인간과 에덴동산
  3: { col: 1, row: 1 },  // 천사와 타락
  4: { col: 1, row: 2 },  // 지옥과 사탄
  5: { col: 0, row: 3 },  // 인간의 죄
  6: { col: 0, row: 4 },  // 원죄
  7: { col: 0, row: 5 },  // 구원
  8: { col: 0, row: 6 },  // 예수님
  9: { col: 0, row: 7 },  // 성령
};

// Connections [Source, Target]
const CONNECTIONS = [
  [0, 1], [1, 2],
  [0, 3], [3, 4],
  [2, 5], [4, 5],
  [5, 6], [6, 7], [7, 8], [8, 9]
];

const flattenNodes = (node: DiagramNode): DiagramNode[] => {
  const list = [node];
  if (node.children && node.children.length > 0) {
    return [...list, ...flattenNodes(node.children[0])];
  }
  return list;
};

export const TreeDiagram: React.FC<TreeDiagramProps> = ({ 
    data, 
    targetLevel = 0, 
    selectedCategory = 'all', 
    onLevelChange 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [containerHeight, setContainerHeight] = useState(800);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedNode, setSelectedNode] = useState<DiagramNode | null>(null);
  const [visibleLevel, setVisibleLevel] = useState(0);

  const nodeList = useMemo(() => flattenNodes(data), [data]);

  // Sync internal state with prop from parent (Legend clicks)
  useEffect(() => {
    setVisibleLevel(targetLevel);
  }, [targetLevel]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
        setContainerHeight(containerRef.current.clientHeight);
        setIsMobile(window.innerWidth < 640);
      }
    };
    handleResize(); // Initial measure
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // --- RESPONSIVE CONSTANTS ---
  const CARD_WIDTH = isMobile ? 240 : 280; 
  const CARD_HEIGHT = isMobile ? 350 : 380; 
  const GAP_X = isMobile ? 20 : 60; 
  const GAP_Y = isMobile ? 60 : 80;

  // Layout Calculation Logic
  const maxDisplacement = CARD_WIDTH + GAP_X + 100; // +100 buffer
  const effectiveContainerWidth = Math.max(containerWidth + maxDisplacement * 2, (CARD_WIDTH * 3) + maxDisplacement * 2);

  const layoutNodes = useMemo(() => {
    const centerX = effectiveContainerWidth / 2;
    const startY = 80; // Top padding

    return nodeList
        .filter(node => node.level <= visibleLevel)
        .filter(node => selectedCategory === 'all' || node.category === selectedCategory) // Apply Category Filter
        .map((node) => {
            const pos = NODE_POSITIONS[node.level];
            if (!pos) return null;

            let xOffset = pos.col * (CARD_WIDTH + GAP_X);
            if (isMobile && pos.col !== 0) {
                xOffset = pos.col * (CARD_WIDTH / 2 + 30); 
            }

            return {
                data: node,
                x: centerX + xOffset - (CARD_WIDTH / 2),
                y: startY + (pos.row * (CARD_HEIGHT + GAP_Y)),
                level: node.level
            };
        }).filter(n => n !== null) as { data: DiagramNode, x: number, y: number, level: number }[];
  }, [nodeList, effectiveContainerWidth, isMobile, CARD_WIDTH, CARD_HEIGHT, GAP_X, GAP_Y, visibleLevel, selectedCategory]);

  const totalHeight = Math.max(containerHeight + 100, (layoutNodes[layoutNodes.length - 1]?.y || 0) + CARD_HEIGHT + 300);
  
  // Center the active node whenever visibleLevel changes
  useEffect(() => {
    if (containerRef.current && layoutNodes.length > 0) {
        // If filtering, focus on the first visible node or just maintain position? 
        // Better to focus on the 'latest' one in the filtered list to ensure visibility.
        const targetNode = layoutNodes[layoutNodes.length - 1];
        
        if (targetNode) {
            const container = containerRef.current;
            const nodeCenterX = targetNode.x + CARD_WIDTH / 2;
            const nodeCenterY = targetNode.y + CARD_HEIGHT / 2;
            const scrollLeft = nodeCenterX - container.clientWidth / 2;
            const scrollTop = nodeCenterY - container.clientHeight / 2;

            container.scrollTo({
                left: scrollLeft,
                top: scrollTop,
                behavior: 'smooth'
            });
        }
    }
  }, [visibleLevel, layoutNodes, CARD_WIDTH, CARD_HEIGHT, selectedCategory]);

  // Helper to update level and notify parent
  const updateLevel = (newLevel: number) => {
    setVisibleLevel(newLevel);
    if (onLevelChange) {
        onLevelChange(newLevel);
    }
  };

  const handleNodeClick = (node: DiagramNode) => {
    setSelectedNode(node);
    // Only advance level if we are in 'all' mode. 
    // In filter mode, advancing might reveal a node that is hidden by filter, causing confusion.
    if (selectedCategory === 'all' && node.level === visibleLevel && visibleLevel < 9) {
        updateLevel(visibleLevel + 1);
    }
  };

  const renderPaths = () => {
    return CONNECTIONS.map(([sourceLevel, targetLevel]) => {
      const source = layoutNodes.find(n => n.level === sourceLevel);
      const target = layoutNodes.find(n => n.level === targetLevel);

      // If either node is missing (e.g. filtered out), don't draw line
      if (!source || !target) return null;

      const sx = source.x + CARD_WIDTH / 2;
      const sy = source.y + CARD_HEIGHT;
      const tx = target.x + CARD_WIDTH / 2;
      const ty = target.y;

      let d = '';
      if (targetLevel === 5) {
         d = `M ${sx} ${sy} L ${tx} ${ty}`;
      } else if (Math.abs(source.x - target.x) < 5) {
         d = `M ${sx} ${sy} L ${tx} ${ty}`;
      } else {
         const cp1x = sx;
         const cp1y = sy + GAP_Y / 2;
         const cp2x = tx;
         const cp2y = ty - GAP_Y / 2;
         d = `M ${sx} ${sy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${tx} ${ty}`;
      }

      return (
        <g key={`link-${sourceLevel}-${targetLevel}`}>
          <defs>
            <marker id="arrow-head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L5,3 z" fill="#94a3b8" />
            </marker>
          </defs>
          <path 
            d={d} 
            fill="none" 
            stroke="#94a3b8" 
            strokeWidth={isMobile ? "1.5" : "2"}
            strokeDasharray={targetLevel === 5 ? "0" : "6,6"} 
            markerEnd="url(#arrow-head)"
            className="opacity-40 animate-in fade-in duration-700"
          />
        </g>
      );
    });
  };

  return (
    <>
      <div 
        ref={containerRef}
        className="w-full h-full overflow-auto bg-[#f0f4f8] relative custom-scrollbar touch-pan-x touch-pan-y scroll-smooth"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }}
      >
        <div style={{ width: effectiveContainerWidth, height: totalHeight, position: 'relative' }}>
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
              {renderPaths()}
          </svg>

          {layoutNodes.map((node) => {
              const { id, title, description, bibleVerse, category, level, icon } = node.data;
              const styles = CATEGORY_COLORS[category];
              const isLastVisible = level === visibleLevel && level < 9 && selectedCategory === 'all';
              const IconComponent = ICON_MAP[icon] || Sparkles;

              return (
              <div
                  key={id}
                  onClick={() => handleNodeClick(node.data)}
                  className={`absolute cursor-pointer transform transition-all duration-500 ease-out active:scale-95 animate-in zoom-in-50 fade-in slide-in-from-bottom-8`}
                  style={{
                    left: node.x,
                    top: node.y,
                    width: CARD_WIDTH,
                    height: CARD_HEIGHT,
                  }}
              >
                  <div 
                  className={`
                      w-full h-full bg-white rounded-3xl shadow-lg hover:shadow-2xl
                      border-[3px] ${styles.border} 
                      flex flex-col relative group transition-all duration-200 overflow-hidden
                      ${level === 5 ? 'ring-4 ring-red-100' : ''}
                      ${selectedNode?.id === id ? 'ring-4 ring-offset-2 ' + styles.border : ''}
                      ${isLastVisible ? 'ring-4 ring-offset-4 ring-blue-100' : ''}
                  `}
                  >
                    {/* Header Strip */}
                    <div className={`h-3 w-full ${styles.bg}`}></div>

                    {/* Content Container */}
                    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
                        
                        {/* Step Badge */}
                        <div className={`
                            mb-2 px-3 py-0.5 rounded-full text-sm font-bold font-sans uppercase tracking-wider
                            ${styles.light} ${styles.text.replace('text-white', '').replace('text-blue-50', 'text-blue-700').replace('text-emerald-50', 'text-emerald-700').replace('text-red-50', 'text-red-700')}
                        `}>
                            STEP {level}
                        </div>

                        {/* Large Icon */}
                        <div className={`
                            mb-2 p-3 rounded-full bg-slate-50 border-2 border-slate-100 shadow-inner
                            group-hover:scale-110 transition-transform duration-300
                        `}>
                            <IconComponent className={`w-10 h-10 md:w-12 md:h-12 ${styles.icon}`} strokeWidth={1.5} />
                        </div>

                        {/* Title */}
                        <h3 className={`font-hand font-bold text-3xl md:text-3xl mb-2 text-slate-800 leading-none`}>
                            {title}
                        </h3>

                        {/* Bible Verse */}
                        <div className="mb-3 px-1 w-full">
                            <p className="font-sans text-lg md:text-xl text-slate-900 font-bold leading-snug break-keep">
                                "{bibleVerse}"
                            </p>
                        </div>

                        {/* Keywords (Diagram Style) */}
                        <div className="space-y-1 mt-auto">
                            {description.map((item, idx) => (
                                <p key={idx} className="text-slate-600 font-sans font-bold text-lg md:text-xl">
                                    {item}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Action Footer - Only show when NOT filtering */}
                    {selectedCategory === 'all' && (
                    <div className={`
                        w-full py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-center
                        group-hover:bg-slate-100 transition-colors
                    `}>
                        {isLastVisible ? (
                            <div className="flex items-center text-blue-600 font-bold text-lg">
                                <ChevronDown className="w-6 h-6 mr-1" />
                                <span>다음 단계</span>
                            </div>
                        ) : (
                            <div className="flex items-center text-slate-500 font-bold text-base tracking-wide group-hover:text-blue-600 transition-colors">
                                <MousePointerClick className="w-5 h-5 mr-1.5" />
                                <span>자세히 보기</span>
                            </div>
                        )}
                    </div>
                    )}
                  </div>
              </div>
              );
          })}
        </div>
      </div>

      {/* Floating Undo/Back Button - Only show in 'All' mode */}
      {selectedCategory === 'all' && visibleLevel > 0 && (
        <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    updateLevel(Math.max(0, visibleLevel - 1));
                }}
                className="flex items-center space-x-2 px-5 py-3 md:px-6 md:py-4 bg-white/90 backdrop-blur text-slate-700 rounded-full shadow-xl border-2 border-slate-200 hover:bg-white hover:border-slate-400 hover:scale-105 transition-all active:scale-95 group"
            >
                <Undo className="w-5 h-5 md:w-6 md:h-6 text-slate-500 group-hover:text-slate-800 transition-colors" />
                <span className="font-bold font-sans text-lg md:text-xl">뒤로 가기</span>
            </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedNode && (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setSelectedNode(null)}
        >
            <div 
                className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className={`flex-none px-6 py-5 ${CATEGORY_COLORS[selectedNode.category].bg} flex items-center justify-between`}>
                     <div className="flex items-center space-x-3">
                        <div className="bg-white/20 p-2 rounded-lg text-white">
                            {React.createElement(ICON_MAP[selectedNode.icon] || Sparkles, { size: 24 })}
                        </div>
                        <h2 className="font-hand text-3xl font-bold text-white tracking-wide">{selectedNode.title}</h2>
                     </div>
                    <button 
                        onClick={() => setSelectedNode(null)}
                        className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-1.5 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-50">
                    
                    {/* Visualizer Inserted Here */}
                    <div className="mb-6 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200">
                         <ConceptVisualizer level={selectedNode.level} category={selectedNode.category} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6">
                        <p className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-5 text-center border-b border-slate-100 pb-5 leading-snug">
                            "{selectedNode.bibleVerse}"
                        </p>
                        <p className="text-slate-800 leading-9 font-sans text-xl md:text-2xl break-keep">
                            {selectedNode.details}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">Key Points</h4>
                        {selectedNode.description.map((item, idx) => (
                            <div key={idx} className="flex items-center p-4 bg-white rounded-xl border border-slate-100">
                                <div className={`w-3 h-3 rounded-full mr-4 ${CATEGORY_COLORS[selectedNode.category].bg}`}></div>
                                <span className="font-bold text-lg md:text-xl text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex-none bg-white px-6 py-4 flex justify-center border-t border-slate-100">
                    <button 
                        onClick={() => setSelectedNode(null)}
                        className="w-full py-4 bg-slate-900 text-white font-bold text-lg rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
                    >
                        닫기
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};
