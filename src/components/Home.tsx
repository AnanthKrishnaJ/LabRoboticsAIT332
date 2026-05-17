import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Play } from 'lucide-react';
import { vivaData } from '../data/vivaData';

const Home = ({ onStart, onShowEquipment, activeTopicIndex, setActiveTopicIndex }: { onStart: () => void, onShowEquipment: () => void, activeTopicIndex: number, setActiveTopicIndex: (idx: number) => void }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <span className="text-amber-500 text-xs font-mono uppercase tracking-[0.2em] mb-4 block">Initialization</span>
        <h1 className="text-4xl md:text-5xl font-light text-zinc-100 mb-8">
          AIT332 Robotics Lab
        </h1>

        <div className="mb-10 text-left space-y-3">
          <h2 className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold ml-2">Select Session Focus</h2>
          {vivaData.map((topicData, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTopicIndex(idx)}
              className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all ${
                activeTopicIndex === idx 
                  ? 'bg-amber-500/10 border-amber-500 text-amber-400' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
              }`}
            >
              <div className="flex flex-col">
                <span className={`font-medium ${activeTopicIndex === idx ? 'text-amber-400' : 'text-zinc-300'}`}>
                  {topicData.topic}
                </span>
                <span className="text-xs mt-1 font-mono opacity-80">
                  {topicData.course}
                </span>
              </div>
              {activeTopicIndex === idx && (
                <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
              )}
            </button>
          ))}
        </div>
        
        <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 border-dashed">
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed text-sm">
            Master the viva questions for your <strong className="text-zinc-300 font-medium">{vivaData[activeTopicIndex].topic}</strong> experiments. Practice with smart terminal flashcards.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={onStart}
              className="flex-1 max-w-[280px] mx-auto flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 px-8 py-4 rounded-full font-bold transition-colors shadow-lg shadow-amber-500/20"
            >
              <Play size={20} className="fill-zinc-950" />
              Begin Session
            </button>
            <button
              onClick={onShowEquipment}
              className="flex-1 max-w-[280px] mx-auto flex items-center justify-center gap-2 border border-zinc-700 hover:bg-zinc-800 text-zinc-400 px-8 py-4 rounded-full font-medium transition-colors"
            >
              <Search size={20} />
              Inspect Hardware
            </button>
          </div>
          
          <div className="mt-8 pt-8 border-t border-zinc-800 text-[10px] uppercase font-mono text-zinc-500 flex items-center justify-center gap-8">
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-zinc-300">{vivaData[activeTopicIndex].questions.length}</span>
              <span className="tracking-widest">Questions</span>
            </div>
            <div className="w-px h-8 bg-zinc-800"></div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-zinc-300">{vivaData[activeTopicIndex].equipment?.length || 0}</span>
              <span className="tracking-widest">Components</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
