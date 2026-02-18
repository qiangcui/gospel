
import React, { useState, useCallback } from 'react';
import { TreeDiagram } from './components/TreeDiagram';
import { treeData } from './data';
import { BookOpen } from 'lucide-react';
import { Category, DiagramNode } from './types';

const App: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  // Helper to find the maximum level associated with a category
  const findMaxLevelForCategory = (node: DiagramNode, category: Category): number => {
    let max = -1;
    if (node.category === category) {
        max = node.level;
    }
    if (node.children) {
        node.children.forEach(child => {
            const childMax = findMaxLevelForCategory(child, category);
            if (childMax > max) max = childMax;
        });
    }
    return max;
  };

  const handleCategoryClick = (category: Category) => {
    // If clicking the same category, toggle off
    if (selectedCategory === category) {
        setSelectedCategory('all');
        return;
    }

    const maxLevel = findMaxLevelForCategory(treeData, category);
    if (maxLevel !== -1) {
        // Ensure all nodes of this category are technically "reached" so they can be filtered
        setCurrentLevel(9); 
        setSelectedCategory(category);
    }
  };

  const handleReset = () => {
      setCurrentLevel(0);
      setSelectedCategory('all');
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#f8f9fa]">
      {/* Header */}
      <header className="flex-none bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-4 shadow-sm z-20 flex items-center justify-between">
        <div className="flex items-center space-x-3 md:space-x-4 cursor-pointer" onClick={handleReset}>
            <div className="bg-slate-800 p-2 md:p-2.5 rounded-lg transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                <BookOpen className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
                <h1 className="text-3xl md:text-5xl font-hand text-slate-800 tracking-wide font-bold select-none">복음의 여정</h1>
            </div>
        </div>
        
        {/* Desktop Legend - Interactive Filter */}
        <div className="hidden md:flex space-x-6 text-2xl lg:text-3xl font-hand text-slate-700 font-bold select-none">
            <button 
                onClick={() => handleCategoryClick('god')}
                className={`flex items-center px-3 py-1 rounded-lg transition-all active:scale-95 group 
                    ${selectedCategory === 'god' ? 'bg-blue-100 ring-2 ring-blue-500' : 'hover:bg-blue-50 opacity-60 hover:opacity-100'}`}
            >
                <span className="w-5 h-5 rounded-full bg-blue-600 mr-2.5 shadow-sm group-hover:scale-110 transition-transform"></span>
                <span className={`transition-colors ${selectedCategory === 'god' ? 'text-blue-800' : 'group-hover:text-blue-700'}`}>하나님</span>
            </button>
            <button 
                onClick={() => handleCategoryClick('human')}
                className={`flex items-center px-3 py-1 rounded-lg transition-all active:scale-95 group 
                    ${selectedCategory === 'human' ? 'bg-emerald-100 ring-2 ring-emerald-500' : 'hover:bg-emerald-50 opacity-60 hover:opacity-100'}`}
            >
                <span className="w-5 h-5 rounded-full bg-emerald-600 mr-2.5 shadow-sm group-hover:scale-110 transition-transform"></span>
                <span className={`transition-colors ${selectedCategory === 'human' ? 'text-emerald-800' : 'group-hover:text-emerald-700'}`}>사람</span>
            </button>
            <button 
                onClick={() => handleCategoryClick('sin')}
                className={`flex items-center px-3 py-1 rounded-lg transition-all active:scale-95 group 
                    ${selectedCategory === 'sin' ? 'bg-red-100 ring-2 ring-red-500' : 'hover:bg-red-50 opacity-60 hover:opacity-100'}`}
            >
                <span className="w-5 h-5 rounded-full bg-red-600 mr-2.5 shadow-sm group-hover:scale-110 transition-transform"></span>
                <span className={`transition-colors ${selectedCategory === 'sin' ? 'text-red-800' : 'group-hover:text-red-700'}`}>죄/타락</span>
            </button>
            <button 
                onClick={() => handleCategoryClick('salvation')}
                className={`flex items-center px-3 py-1 rounded-lg transition-all active:scale-95 group 
                    ${selectedCategory === 'salvation' ? 'bg-amber-100 ring-2 ring-amber-500' : 'hover:bg-amber-50 opacity-60 hover:opacity-100'}`}
            >
                <span className="w-5 h-5 rounded-full bg-amber-500 mr-2.5 shadow-sm group-hover:scale-110 transition-transform"></span>
                <span className={`transition-colors ${selectedCategory === 'salvation' ? 'text-amber-800' : 'group-hover:text-amber-700'}`}>구원</span>
            </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        <TreeDiagram 
            data={treeData} 
            targetLevel={currentLevel} 
            selectedCategory={selectedCategory}
            onLevelChange={setCurrentLevel} 
        />
      </main>
    </div>
  );
};

export default App;
