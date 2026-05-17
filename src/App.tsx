import { useState } from 'react';
import Home from './components/Home';
import Flashcards from './components/Flashcards';
import EquipmentList from './components/EquipmentList';
import { vivaData } from './data/vivaData';

export type ViewMode = 'home' | 'flashcards' | 'equipment';

export default function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [activeTopicIndex, setActiveTopicIndex] = useState<number>(0);

  return (
    <div className="h-screen w-full bg-zinc-950 text-zinc-100 font-sans flex flex-col overflow-hidden select-none">
      <header className="h-20 border-b border-zinc-800 flex flex-shrink-0 items-center justify-between px-4 sm:px-8 bg-zinc-900/50">
        <div 
          className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setView('home')}
        >
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-zinc-950 tracking-tighter">
            VA
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-bold tracking-tight uppercase">AIT332 Robotics Lab</h1>
            <p className="text-[10px] sm:text-xs text-zinc-500 font-mono tracking-widest hidden sm:block">TERMINAL: VIVA_ASKER_V1.0.4</p>
          </div>
        </div>
        <div className="flex gap-4 sm:gap-6 items-center">
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Session Focus</p>
            <div className="text-sm w-[150px] font-semibold text-amber-400 text-right truncate">
              {vivaData[activeTopicIndex].topic}
            </div>
          </div>
          <div className="hidden md:block h-10 w-px bg-zinc-800"></div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest">System</span>
            <span className="text-sm font-mono text-zinc-400 uppercase">{view}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {view === 'home' && <Home onStart={() => setView('flashcards')} onShowEquipment={() => setView('equipment')} activeTopicIndex={activeTopicIndex} setActiveTopicIndex={setActiveTopicIndex} />}
        {view === 'flashcards' && <Flashcards onBack={() => setView('home')} activeTopicIndex={activeTopicIndex} />}
        {view === 'equipment' && <EquipmentList onBack={() => setView('home')} activeTopicIndex={activeTopicIndex} />}
      </main>

      <footer className="hidden sm:flex h-12 border-t border-zinc-800 bg-zinc-900 px-8 items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex-shrink-0">
        <div className="flex gap-8">
          <span>STATUS: <span className="text-green-500">ACTIVE</span></span>
          <span>LATENCY: 12ms</span>
          <span>CANDIDATE: LAB_USER_01</span>
        </div>
      </footer>
    </div>
  );
}
