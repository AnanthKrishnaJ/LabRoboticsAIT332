import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Check, X, RefreshCcw, Send, Search } from 'lucide-react';
import { vivaData } from '../data/vivaData';

function getSimilarityData(userAns: string, actualAns: string) {
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '');
  const u = normalize(userAns);
  const a = normalize(actualAns);

  if (u === a) return { isSimilar: true, matchWords: new Set(userAns.split(/\s+/).map(w => normalize(w))) };
  if (u.length === 0) return { isSimilar: false, matchWords: new Set<string>() };

  const stopWords = new Set(['is','the','it','to','of','and','in','for','with','on','at','by','from','a','an','that','this','are']);
  const uTokens = u.split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));
  const aTokens = a.split(/\s+/).filter(w => w.length > 2 && !stopWords.has(w));

  if (uTokens.length === 0 || aTokens.length === 0) return { isSimilar: false, matchWords: new Set<string>() };

  let matchCount = 0;
  const matchWords = new Set<string>();
  for (const ut of uTokens) {
    if (aTokens.some(at => at.includes(ut) || ut.includes(at))) {
      matchCount++;
      matchWords.add(ut);
      const matchedTokens = aTokens.filter(at => at.includes(ut) || ut.includes(at));
      matchedTokens.forEach(t => matchWords.add(t));
    }
  }

  const coverage = matchCount / uTokens.length;
  const actualCoverage = matchCount / aTokens.length;

  return { isSimilar: coverage >= 0.5 || actualCoverage >= 0.4, matchWords };
}

function HighlightedText({ text, matchWords, highlightColor = 'amber' }: { text: string, matchWords: Set<string>, highlightColor?: 'amber' | 'emerald' }) {
  if (matchWords.size === 0) return <>{text}</>;
  const words = text.split(/(\s+)/);
  const colorClass = highlightColor === 'emerald' ? 'text-emerald-400 bg-emerald-500/20' : 'text-amber-400 bg-amber-500/20';
  
  return (
    <>
      {words.map((word, i) => {
        const normalized = word.toLowerCase().replace(/[^a-z0-9\s]/g, '');
        if (normalized.length < 3) return <span key={i}>{word}</span>;
        const isMatch = Array.from(matchWords).some(mw => mw.length > 2 && (normalized.includes(mw) || mw.includes(normalized)));
        return isMatch ? <span key={i} className={`${colorClass} font-bold px-0.5 rounded`}>{word}</span> : <span key={i}>{word}</span>;
      })}
    </>
  );
}

const playSound = (type: 'flip' | 'correct' | 'wrong' | 'complete') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.setValueAtTime(600, ctx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'complete') {
      const playNote = (freq: number, startTime: number) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.1, startTime);
        g.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
        o.start(startTime);
        o.stop(startTime + 0.3);
      };
      playNote(400, ctx.currentTime);
      playNote(500, ctx.currentTime + 0.1);
      playNote(600, ctx.currentTime + 0.2);
      playNote(800, ctx.currentTime + 0.3);
    }
  } catch (e) {
    console.error("Audio playback failed", e);
  }
};

const Flashcards = ({ onBack, activeTopicIndex }: { onBack: () => void, activeTopicIndex: number }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState({ known: 0, review: 0 });
  const [completed, setCompleted] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<'mastered' | 'review' | null>(null);
  const [matchWords, setMatchWords] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'flashcards' | 'list'>('flashcards');
  const [showEmptyError, setShowEmptyError] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const questions = vivaData[activeTopicIndex].questions;
  const filteredQuestions = questions.filter(item => 
    item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.a.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Reset flip state when card changes
  useEffect(() => {
    setIsFlipped(false);
    setUserAnswer('');
    setEvaluation(null);
    setMatchWords(new Set());
  }, [currentIndex]);

  const submitAnswer = () => {
    if (!userAnswer.trim()) {
       setShowEmptyError(true);
       setTimeout(() => setShowEmptyError(false), 600);
       return;
    }
    const { isSimilar, matchWords } = getSimilarityData(userAnswer, questions[currentIndex].a);
    setEvaluation(isSimilar ? 'mastered' : 'review');
    setMatchWords(matchWords);
    setIsFlipped(true);
    playSound(isSimilar ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      playSound('flip');
    } else {
      setCompleted(true);
      playSound('complete');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      playSound('flip');
    }
  };

  const handleScore = (knewIt: boolean) => {
    if (knewIt) {
      playSound('correct');
      setScore(s => ({ ...s, known: s.known + 1 }));
    } else {
      playSound('wrong');
      setScore(s => ({ ...s, review: s.review + 1 }));
    }
    // handleNext will play 'flip' if not complete, which might override or mix with correct/wrong. 
    // Usually that's fine, two sounds playing at once in Web Audio API mix naturally.
    handleNext();
  };

  const restart = () => {
    playSound('flip');
    setCurrentIndex(0);
    setScore({ known: 0, review: 0 });
    setCompleted(false);
    setIsFlipped(false);
  };

  return (
    <div className="flex-1 flex flex-col p-8 overflow-y-auto w-full relative">
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 flex flex-wrap gap-2 justify-end">
        <button 
          onClick={() => setViewMode(v => v === 'flashcards' ? 'list' : 'flashcards')}
          className="text-amber-500 hover:text-amber-400 hover:bg-zinc-800 font-medium flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 transition-all shadow-lg bg-zinc-950/80 backdrop-blur-md text-sm"
        >
          {viewMode === 'flashcards' ? 'View All Questions' : 'Flashcard Mode'}
        </button>
        <button 
          onClick={onBack}
          className="text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 font-medium flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 transition-all shadow-lg bg-zinc-950/80 backdrop-blur-md text-sm"
        >
          <X size={18} /> Exit
        </button>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'list' ? (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 flex flex-col w-full max-w-4xl mx-auto pt-16 sm:pt-20 pb-8"
          >
            <div className="mb-8">
              <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Question Bank</h2>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                 <div>
                   <h1 className="text-3xl font-light text-zinc-100">All Master Questions</h1>
                   <p className="text-amber-500 text-sm mt-2 font-mono">Total available: {filteredQuestions.length}</p>
                 </div>
                 <div className="relative w-full sm:max-w-[240px]">
                   <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                   <input 
                     type="text"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     placeholder="Search..."
                     className="w-full bg-zinc-950/50 border border-zinc-700/80 rounded-full py-2 pl-10 pr-4 text-sm text-zinc-300 focus:outline-none focus:border-amber-500/50 transition-colors"
                   />
                 </div>
              </div>
            </div>
            
            <div className="grid gap-6">
              {filteredQuestions.length > 0 ? filteredQuestions.map((item, index) => (
                <div key={index} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <span className="text-amber-500 text-xs font-mono mb-2 block">Q{(questions.indexOf(item) + 1).toString().padStart(2, '0')}</span>
                  <h3 className="text-lg font-light text-zinc-100 mb-4">{item.q}</h3>
                  <div className="p-4 rounded-xl bg-zinc-950/50 border border-zinc-800/80 border-dashed">
                    <p className="text-sm text-zinc-400 leading-relaxed"><span className="text-zinc-500 font-semibold mr-2 uppercase tracking-widest text-[10px]">Expected Answer:</span> {item.a}</p>
                  </div>
                </div>
              )) : (
                <div className="py-12 text-center border border-zinc-800/80 border-dashed rounded-2xl bg-zinc-900/20">
                  <p className="text-zinc-500">No questions match your search parameters.</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : !completed ? (
          <motion.div
            key="flashcard-container"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 flex flex-col items-center justify-center relative w-full h-full pt-16 sm:pt-0"
          >
            {/* Visual Progress Tracker */}
            <div className="absolute top-0 w-full max-w-2xl px-6 sm:px-0 flex flex-col gap-3 py-6 z-10 transition-all">
              <div className="flex justify-between items-center text-xs font-mono font-medium text-zinc-500 uppercase tracking-widest">
                <span>Question {currentIndex + 1} of {questions.length}</span>
                <span className="text-amber-500/80">{Math.round(((currentIndex) / questions.length) * 100)}% Complete</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50">
                <motion.div 
                  className="h-full bg-amber-500"
                  initial={{ width: `${((currentIndex) / questions.length) * 100}%` }}
                  animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                />
              </div>
            </div>

            <div className="absolute top-16 left-4 sm:top-24 sm:left-12 text-[80px] sm:text-[120px] font-bold text-zinc-900 leading-none select-none z-0 hidden sm:block">
              {(currentIndex + 1).toString().padStart(2, '0')}
            </div>
            
            <div className="max-w-2xl w-full z-10 pt-8 sm:pt-16">
              <span className="text-amber-500 text-xs font-mono uppercase tracking-[0.2em] mb-4 block">Question for Candidate</span>
              <h3 className="text-2xl sm:text-4xl font-light leading-snug text-zinc-100 mb-8 min-h-[120px]">
                {questions[currentIndex].q}
              </h3>

              {/* User Input Area */}
              {!isFlipped && (
                 <div className="w-full mb-8 z-10 relative">
                    <style>
                      {`
                        @keyframes shake {
                          0%, 100% { transform: translateX(0); }
                          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
                          20%, 40%, 60%, 80% { transform: translateX(4px); }
                        }
                        .animate-shake {
                          animation: shake 0.4s ease-in-out;
                        }
                      `}
                    </style>
                    <textarea
                      value={userAnswer}
                      onChange={(e) => {
                        setUserAnswer(e.target.value);
                        if (showEmptyError) setShowEmptyError(false);
                      }}
                      placeholder="Enter your answer..."
                      className={`w-full bg-zinc-900/80 border ${showEmptyError ? 'border-red-500/80 animate-shake' : 'border-zinc-800'} rounded-xl p-6 text-zinc-300 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all resize-none h-32 font-mono text-sm leading-relaxed placeholder:text-zinc-600`}
                      onKeyDown={(e) => {
                         if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            submitAnswer();
                         }
                      }}
                    />
                 </div>
              )}

              {/* Answer Reveal Section */}
              <div className={`p-8 rounded-2xl bg-zinc-900 border border-zinc-800 border-dashed transition-all duration-500 ${isFlipped ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-4 absolute w-full pointer-events-none'}`}>
                <div className="flex flex-col items-center gap-4">
                  <p className="text-zinc-500 text-sm uppercase tracking-widest font-semibold">Expected Answer</p>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
                  <p className="text-lg text-center text-zinc-400 leading-relaxed whitespace-pre-wrap">
                    <HighlightedText text={questions[currentIndex].a} matchWords={matchWords} highlightColor={evaluation === 'mastered' ? 'emerald' : 'amber'} />
                  </p>

                  {evaluation && (
                     <div className={`mt-6 p-4 rounded-xl w-full text-center border ${evaluation === 'mastered' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' : 'border-amber-500/30 bg-amber-500/10 text-amber-500'}`}>
                        <div className="text-[10px] uppercase tracking-widest font-bold mb-1 opacity-80">System Assessment</div>
                        <div className="text-sm font-medium mb-3">{evaluation === 'mastered' ? 'Response matches key logic parameters.' : 'Response deviates from expected parameters.'}</div>
                        <div className="text-xs text-zinc-400 italic">
                          Your input: "<HighlightedText text={userAnswer} matchWords={matchWords} highlightColor={evaluation === 'mastered' ? 'emerald' : 'amber'} />"
                        </div>
                     </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Controls */}
            <div className="mt-8 sm:mt-16 flex flex-wrap justify-center gap-4 z-10 w-full relative">
              {!isFlipped ? (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    disabled={currentIndex === 0}
                    className="px-8 py-3 rounded-full border border-zinc-800 text-zinc-600 hover:bg-zinc-900 font-medium transition-colors hover:text-zinc-500 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); playSound('flip'); setIsFlipped(true); }}
                    className="px-8 py-3 rounded-full border border-zinc-700 text-zinc-400 hover:bg-zinc-800 font-medium transition-colors"
                  >
                    Reveal Answer
                  </button>
                  <button 
                     onClick={(e) => { e.stopPropagation(); submitAnswer(); }}
                     className="px-8 py-3 rounded-full bg-amber-500 text-zinc-950 font-bold hover:bg-amber-400 shadow-lg shadow-amber-500/20 transition-colors flex items-center gap-2"
                  >
                     Check Answer <Send size={16} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="px-8 py-3 rounded-full border border-zinc-800 text-zinc-600 hover:bg-zinc-900 font-medium transition-colors hover:text-zinc-500"
                  >
                    Skip <ChevronRight size={18} className="inline ml-1" />
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleScore(false); }}
                    className={`flex items-center gap-2 px-8 py-3 rounded-full border border-red-900/50 bg-red-950/20 text-red-500 hover:bg-red-900/40 font-medium transition-colors ${evaluation === 'review' ? 'ring-2 ring-red-500/50 ring-offset-2 ring-offset-zinc-950' : ''}`}
                  >
                    <X size={18} /> Needs Review
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleScore(true); }}
                    className={`flex items-center gap-2 px-8 py-3 rounded-full border border-emerald-900/50 bg-emerald-950/20 text-emerald-500 hover:bg-emerald-900/40 font-medium transition-colors ${evaluation === 'mastered' ? 'ring-2 ring-emerald-500/50 ring-offset-2 ring-offset-zinc-950' : ''}`}
                  >
                    <Check size={18} /> Mastered
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="completion-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center w-full h-full"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 md:p-16 text-center max-w-2xl w-full">
              <div className="w-24 h-24 border border-zinc-800 bg-zinc-950 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={48} strokeWidth={2} />
              </div>
              <h2 className="text-3xl font-light text-zinc-100 mb-4">Session Complete</h2>
              <p className="text-lg text-zinc-500 mb-10 max-w-md mx-auto">
                Candidate has reviewed all {questions.length} topics for {vivaData[activeTopicIndex].topic}.
              </p>
              
              <div className="flex gap-4 max-w-sm mx-auto mb-10 justify-center">
                <div className="flex flex-col items-center p-6 bg-zinc-950 border border-zinc-800 rounded-2xl w-32">
                  <div className="text-4xl font-light text-emerald-500 mb-2">{score.known}</div>
                  <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Mastered</div>
                </div>
                <div className="flex flex-col items-center p-6 bg-zinc-950 border border-zinc-800 rounded-2xl w-32">
                  <div className="text-4xl font-light text-amber-500 mb-2">{score.review}</div>
                  <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">To Review</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={restart}
                  className="flex items-center justify-center gap-2 bg-amber-500 text-zinc-950 hover:bg-amber-400 py-3 px-8 rounded-full font-bold transition-colors shadow-lg shadow-amber-500/20"
                >
                  <RefreshCcw size={18} /> New Session
                </button>
                <button 
                  onClick={onBack}
                  className="flex items-center justify-center gap-2 border border-zinc-700 bg-transparent text-zinc-400 hover:bg-zinc-800 py-3 px-8 rounded-full font-medium transition-colors"
                >
                  Return to Hub
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Flashcards;
