import { motion } from 'motion/react';
import { ChevronLeft, X, Zap, Cpu, Battery, Disc, Lightbulb, Monitor } from 'lucide-react';
import { vivaData } from '../data/vivaData';
import { useState, useEffect, useRef } from 'react';

const AssemblyDiagram = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // subtract some buffer for aesthetic padding on mobile
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Assembly Architecture / Schematic</h3>
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden">
        <div 
          className="relative w-[600px] h-[400px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${400 - (400 * scale)}px`
          }}
        >
          <style>
            {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-signal { stroke-dasharray: 2 4; animation: flowAnim 0.6s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
              @keyframes pulseLine {
                0% { opacity: 0.4; }
                50% { opacity: 1; }
                100% { opacity: 0.4; }
              }
              .pulse-line { animation: pulseLine 2s ease-in-out infinite; }
            `}
          </style>

          {/* Connection Lines (SVG) */}
          <svg width="600" height="400" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
             {/* 9V Battery to L298N (Bottom to Center) */}
             <path d="M 280 310 L 280 235" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <text x="280" y="275" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">9V</text>
             
             {/* Battery GND to L298N */}
             <path d="M 320 310 L 320 235" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="320" y="275" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
             
             {/* L298N GND to Arduino GND (routing around right) */}
             <path d="M 340 235 L 420 235 L 420 55 L 380 55" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="420" y="150" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 420 150)" stroke="#09090b" strokeWidth="3" paintOrder="stroke">Common GND</text>

             {/* L298N 5V to Arduino 5V */}
             <path d="M 240 165 L 240 90" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <text x="240" y="130" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">5V</text>

             {/* Arduino D9-D12 to L298N IN1-IN4 */}
             <path d="M 265 90 L 265 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" />
             <path d="M 285 90 L 285 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" style={{ animationDelay: '0.1s' }} />
             <path d="M 305 90 L 305 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" style={{ animationDelay: '0.2s' }} />
             <path d="M 325 90 L 325 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" style={{ animationDelay: '0.3s' }} />
             
             <text x="265" y="105" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D9</text>
             <text x="285" y="115" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D10</text>
             <text x="305" y="105" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D11</text>
             <text x="325" y="115" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D12</text>
             
             <text x="265" y="150" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN1</text>
             <text x="285" y="160" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN2</text>
             <text x="305" y="150" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN3</text>
             <text x="325" y="160" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN4</text>

             {/* Arduino D5,D6 to L298N ENA,ENB */}
             <path d="M 345 90 L 345 165" stroke="#f59e0b" strokeWidth="2" fill="none" className="flow-signal pulse-line" />
             <path d="M 365 90 L 365 165" stroke="#f59e0b" strokeWidth="2" fill="none" className="flow-signal pulse-line" style={{ animationDelay: '0.2s' }} />
             
             <text x="345" y="105" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D5</text>
             <text x="365" y="115" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D6</text>
             <text x="345" y="150" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">ENA</text>
             <text x="365" y="160" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">ENB</text>

             {/* L298N to Motor 1 */}
             <path d="M 220 185 L 140 185" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <path d="M 220 215 L 140 215" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="180" y="181" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT1(+)</text>
             <text x="180" y="227" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT2(-)</text>
             
             {/* L298N to Motor 2 */}
             <path d="M 380 185 L 460 185" stroke="#10b981" strokeWidth="2" fill="none" className="flow-power" />
             <path d="M 380 215 L 460 215" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="420" y="181" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT3(+)</text>
             <text x="420" y="227" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT4(-)</text>
          </svg>

          {/* Arduino */}
          <div className="absolute w-[160px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.1)] z-10" style={{ left: '220px', top: '20px' }}>
            <Cpu size={20} className="text-amber-500 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase leading-none">Arduino Uno</span>
            <span className="text-[9px] text-zinc-500 mt-1 font-mono leading-none">Controller</span>
          </div>

          {/* L298N Motor Driver */}
          <div className="absolute w-[160px] h-[70px] bg-zinc-950 border border-amber-500/50 rounded-xl p-2 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)] z-10" style={{ left: '220px', top: '165px' }}>
            <Zap size={20} className="text-amber-400 mb-1" />
            <span className="text-xs font-bold text-amber-500 uppercase leading-none">L298N Driver</span>
            <span className="text-[9px] text-zinc-500 mt-1 font-mono leading-none">H-Bridge IC</span>
          </div>

          {/* Battery */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '240px', top: '310px' }}>
            <Battery size={20} className="text-zinc-400 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase leading-none">9V Battery</span>
          </div>

          {/* Motor 1 */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '20px', top: '165px' }}>
            <Disc size={20} className="text-red-400 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase text-center leading-none">Motor 1<br/><span className="text-[9px] text-zinc-500">(Left)</span></span>
          </div>

          {/* Motor 2 */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '460px', top: '165px' }}>
            <Disc size={20} className="text-emerald-400 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase text-center leading-none">Motor 2<br/><span className="text-[9px] text-zinc-500">(Right)</span></span>
          </div>

        </div>
      </div>
    </div>
  )
}

const Session4DiagramMotor = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // subtract some buffer for aesthetic padding on mobile
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Assembly Architecture / Schematic</h3>
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden">
        <div 
          className="relative w-[600px] h-[400px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${400 - (400 * scale)}px`
          }}
        >
          <style>
            {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-signal { stroke-dasharray: 2 4; animation: flowAnim 0.6s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
              @keyframes pulseLine {
                0% { opacity: 0.4; }
                50% { opacity: 1; }
                100% { opacity: 0.4; }
              }
              .pulse-line { animation: pulseLine 2s ease-in-out infinite; }
            `}
          </style>

          {/* Connection Lines (SVG) */}
          <svg width="600" height="400" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
             {/* 9V Battery to L298N */}
             <path d="M 390 310 L 390 235" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <text x="390" y="275" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">12V/9V</text>
             
             {/* Battery GND to L298N */}
             <path d="M 430 310 L 430 235" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="430" y="275" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
             
             {/* L298N GND to Arduino GND */}
             <path d="M 450 235 L 530 235 L 530 55 L 380 55" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="530" y="150" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 530 150)" stroke="#09090b" strokeWidth="3" paintOrder="stroke">Common GND</text>

             {/* Potentiometer VCC (5V Arduino) */}
             <path d="M 240 70 L 160 70 L 160 310 L 220 310" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <text x="160" y="150" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 160 150)" stroke="#09090b" strokeWidth="3" paintOrder="stroke">5V</text>

             {/* Potentiometer GND (Arduino GND) */}
             <path d="M 240 50 L 140 50 L 140 330 L 220 330" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             
             {/* Potentiometer OUT to Arduino A0 */}
             <path d="M 260 90 L 260 320" stroke="#eab308" strokeWidth="2" fill="none" className="flow-signal" />
             <text x="260" y="200" fill="#eab308" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 260 200)" stroke="#09090b" strokeWidth="3" paintOrder="stroke">A0</text>

             {/* Arduino D9, D8, D7 to L298N ENA, IN1, IN2 */}
             <path d="M 320 90 L 320 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" />
             <path d="M 340 90 L 340 165" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-signal" style={{ animationDelay: '0.1s' }} />
             <path d="M 360 90 L 360 165" stroke="#f59e0b" strokeWidth="2" fill="none" className="flow-signal pulse-line" style={{ animationDelay: '0.2s' }} />
             
             <text x="320" y="115" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D7</text>
             <text x="340" y="105" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D8</text>
             <text x="360" y="115" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D9</text>
             
             <text x="320" y="150" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN2</text>
             <text x="340" y="140" fill="#3b82f6" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">IN1</text>
             <text x="360" y="150" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">ENA</text>

             {/* L298N to Motor */}
             <path d="M 330 185 L 220 185" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <path d="M 330 215 L 220 215" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="275" y="181" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT1(+)</text>
             <text x="275" y="227" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">OUT2(-)</text>
          </svg>

          {/* Arduino */}
          <div className="absolute w-[160px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.1)] z-10" style={{ left: '220px', top: '20px' }}>
            <Cpu size={20} className="text-amber-500 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase leading-none">Arduino Uno</span>
            <span className="text-[9px] text-zinc-500 mt-1 font-mono leading-none">Controller</span>
          </div>

          {/* L298N Motor Driver */}
          <div className="absolute w-[160px] h-[70px] bg-zinc-950 border border-amber-500/50 rounded-xl p-2 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)] z-10" style={{ left: '330px', top: '165px' }}>
            <Zap size={20} className="text-amber-400 mb-1" />
            <span className="text-xs font-bold text-amber-500 uppercase leading-none">L298N Driver</span>
            <span className="text-[9px] text-zinc-500 mt-1 font-mono leading-none">H-Bridge IC</span>
          </div>

          {/* Motor */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '100px', top: '165px' }}>
            <Disc size={20} className="text-red-400 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase text-center leading-none">DC Motor</span>
          </div>
          
          {/* Potentiometer */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '220px', top: '280px' }}>
            <div className="w-[30px] h-[30px] rounded-full border-2 border-zinc-600 flex items-center justify-center bg-zinc-800 relative mb-1">
               <div className="absolute w-1 h-2 bg-amber-500 rounded-full top-1 left-1/2 -translate-x-1/2 origin-bottom rotate-45"></div>
            </div>
            <span className="text-xs font-bold text-zinc-300 uppercase text-center leading-none">Potentiometer</span>
          </div>

          {/* Battery */}
          <div className="absolute w-[120px] h-[70px] bg-zinc-950 border border-zinc-700 rounded-xl p-2 flex flex-col items-center justify-center shadow-md z-10" style={{ left: '350px', top: '310px' }}>
            <Battery size={20} className="text-zinc-400 mb-1" />
            <span className="text-xs font-bold text-zinc-300 uppercase leading-none">9V Battery</span>
          </div>

        </div>
      </div>
    </div>
  )
}

const Session2DiagramLED = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Circuit Diagram: Basic LED</h3>
        <Zap size={14} className="text-amber-500" />
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden bg-zinc-950/30">
        <div 
          className="relative w-[600px] h-[300px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${300 - (300 * scale)}px`
          }}
        >
          <style>
             {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
             `}
          </style>

          <svg width="600" height="300" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
             <path d="M 200 120 L 260 120" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
             <text x="230" y="110" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D13</text>
             
             <path d="M 320 120 L 380 120" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />

             <path d="M 440 120 L 480 120 L 480 200 L 200 200" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="340" y="210" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
          </svg>

          {/* Arduino Side */}
          <div className="absolute w-[160px] h-[160px] bg-zinc-950 border border-zinc-700 rounded-xl p-3 flex flex-col shadow-[0_0_15px_rgba(245,158,11,0.05)] z-10" style={{ left: '40px', top: '90px' }}>
            <div className="flex items-center gap-2 mb-4 justify-center">
              <Cpu size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Arduino Uno</span>
            </div>
            
            <div className="flex flex-col gap-1 w-full mt-2">
              <div className="w-full flex justify-end px-2"><span className="text-[10px] text-red-400 font-mono">D13</span></div>
            </div>

            <div className="flex flex-col gap-1 w-full mt-[60px]">
              <div className="w-full flex justify-end px-2"><span className="text-[10px] text-zinc-500 font-mono">GND</span></div>
            </div>
          </div>

          <div className="absolute w-[60px] h-[24px] bg-[#d97706] border-2 border-[#b45309] rounded-sm flex items-center justify-center z-10 shadow-lg" style={{ left: '260px', top: '108px' }}>
            <span className="text-[9px] text-[#fffbeb] font-bold">220Ω</span>
          </div>

          {/* LED */}
          <div className="absolute w-[60px] h-[60px] bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col items-center justify-center shadow-lg z-10" style={{ left: '380px', top: '90px' }}>
             <Lightbulb size={24} className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
             <div className="absolute -bottom-6 w-[80px] flex justify-between text-[10px] font-mono font-bold">
               <span className="text-red-400 bg-zinc-950 px-1 rounded border border-zinc-800">+ Anode</span>
               <span className="text-zinc-500 bg-zinc-950 px-1 rounded border border-zinc-800">- Cathode</span>
             </div>
          </div>

        </div>
      </div>
    </div>
  )
}

const Session3DiagramIR = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Circuit Diagram: IR Sensor</h3>
        <Zap size={14} className="text-amber-500" />
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden bg-zinc-950/30">
        <div 
          className="relative w-[600px] h-[300px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${300 - (300 * scale)}px`
          }}
        >
          <style>
             {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
              .flow-data { stroke-dasharray: 4 4; animation: flowAnim 2s linear infinite; }
             `}
          </style>

          <svg width="600" height="300" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
            {/* VCC to IR Sensor */}
            <path d="M 200 130 L 380 130" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
            <text x="290" y="120" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">5V</text>

            {/* GND to IR Sensor */}
             <path d="M 200 160 L 380 160" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="290" y="150" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
            
             {/* OUT to A0 */}
             <path d="M 200 190 L 380 190" stroke="#22c55e" strokeWidth="2" fill="none" className="flow-data" />
             <text x="290" y="180" fill="#22c55e" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">A0 (OUT)</text>
          </svg>

          {/* Arduino Side */}
          <div className="absolute w-[160px] h-[160px] bg-zinc-950 border border-zinc-700 rounded-xl p-3 flex flex-col shadow-[0_0_15px_rgba(245,158,11,0.05)] z-10" style={{ left: '40px', top: '90px' }}>
            <div className="flex items-center gap-2 mb-2 justify-center">
              <Cpu size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Arduino Uno</span>
            </div>
            
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-end"><span className="text-[10px] text-red-500 font-mono">5V</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-end"><span className="text-[10px] text-zinc-500 font-mono">GND</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-end"><span className="text-[10px] text-green-500 font-mono">A0</span></div></div>
          </div>

          {/* IR Sensor */}
          <div className="absolute w-[160px] h-[160px] bg-[#171717] border-2 border-[#262626] rounded-xl flex flex-col items-center shadow-[0_0_20px_rgba(34,197,94,0.1)] z-10 overflow-hidden" style={{ left: '380px', top: '90px' }}>
             <div className="w-full bg-[#262626] px-3 py-2 border-b border-[#404040] flex justify-between items-center z-20">
               <span className="text-[9px] font-bold text-green-400 tracking-wider">IR Sensor</span>
             </div>
             
             {/* IR Sensor Elements */}
             <div className="absolute top-[35%] w-[80%] left-[10%] flex justify-center gap-4 opacity-40 z-0 pointer-events-none">
               <div className="w-10 h-10 rounded-full bg-zinc-700 border border-zinc-600"></div>
               <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800"></div>
             </div>

             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-start"><span className="text-[10px] text-red-500 font-mono font-bold bg-[#171717]/80 rounded px-1">VCC</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-start"><span className="text-[10px] text-zinc-400 font-mono font-bold bg-[#171717]/80 rounded px-1">GND</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-start"><span className="text-[10px] text-green-400 font-mono font-bold bg-[#171717]/80 rounded px-1">OUT</span></div></div>
          </div>

        </div>
      </div>
    </div>
  )
}

const Session3DiagramUltrasonic = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Circuit Diagram: Ultrasonic Sensor</h3>
        <Zap size={14} className="text-amber-500" />
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden bg-zinc-950/30">
        <div 
          className="relative w-[600px] h-[300px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${300 - (300 * scale)}px`
          }}
        >
          <style>
             {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
              .flow-data { stroke-dasharray: 4 4; animation: flowAnim 2s linear infinite; }
             `}
          </style>

          <svg width="600" height="300" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
            {/* VCC to Ultrasonic Sensor */}
            <path d="M 200 130 L 380 130" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
            <text x="290" y="120" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">5V</text>

            {/* GND to Ultrasonic Sensor */}
             <path d="M 200 160 L 380 160" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="290" y="150" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
            
             {/* Trig to D9 */}
             <path d="M 200 190 L 380 190" stroke="#0ea5e9" strokeWidth="2" fill="none" className="flow-data" />
             <text x="290" y="180" fill="#0ea5e9" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D9 (Trig)</text>
             
             {/* Echo to D10 */}
             <path d="M 200 220 L 380 220" stroke="#eab308" strokeWidth="2" fill="none" className="flow-data" />
             <text x="290" y="210" fill="#eab308" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">D10 (Echo)</text>
          </svg>

          {/* Arduino Side */}
          <div className="absolute w-[160px] h-[160px] bg-zinc-950 border border-zinc-700 rounded-xl p-3 flex flex-col shadow-[0_0_15px_rgba(245,158,11,0.05)] z-10" style={{ left: '40px', top: '90px' }}>
            <div className="flex items-center gap-2 mb-2 justify-center">
              <Cpu size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Arduino Uno</span>
            </div>
            
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-end"><span className="text-[10px] text-red-500 font-mono">5V</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-end"><span className="text-[10px] text-zinc-500 font-mono">GND</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-end"><span className="text-[10px] text-sky-500 font-mono">D9</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '130px' }}><div className="flex justify-end"><span className="text-[10px] text-yellow-500 font-mono">D10</span></div></div>
          </div>

          {/* Ultrasonic Sensor */}
          <div className="absolute w-[160px] h-[160px] bg-[#171717] border-2 border-[#262626] rounded-xl flex flex-col items-center shadow-[0_0_20px_rgba(14,165,233,0.1)] z-10 overflow-hidden" style={{ left: '380px', top: '90px' }}>
             <div className="w-full bg-[#262626] px-3 py-2 border-b border-[#404040] flex justify-between items-center z-20">
               <span className="text-[9px] font-bold text-sky-400 tracking-wider">HC-SR04</span>
             </div>
             
             {/* HC-SR04 Visuals */}
             <div className="absolute top-[35%] w-[80%] left-[10%] flex justify-between items-center opacity-40 z-0 pointer-events-none">
               <div className="w-14 h-14 rounded-full border-4 border-zinc-700 bg-zinc-900 shadow-inner flex items-center justify-center">
                 <div className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-800/50"></div>
               </div>
               <div className="w-14 h-14 rounded-full border-4 border-zinc-700 bg-zinc-900 shadow-inner flex items-center justify-center">
                 <div className="w-8 h-8 rounded-full border border-zinc-800 bg-zinc-800/50"></div>
               </div>
             </div>

             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-start"><span className="text-[10px] text-red-500 font-mono font-bold bg-[#171717]/80 rounded px-1">VCC</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-start"><span className="text-[10px] text-zinc-400 font-mono font-bold bg-[#171717]/80 rounded px-1">GND</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-start"><span className="text-[10px] text-sky-400 font-mono font-bold bg-[#171717]/80 rounded px-1">Trig</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '130px' }}><div className="flex justify-start"><span className="text-[10px] text-yellow-500 font-mono font-bold bg-[#171717]/80 rounded px-1">Echo</span></div></div>
          </div>

        </div>
      </div>
    </div>
  )
}
const Session2DiagramLCD = ({ activeTopicIndex }: { activeTopicIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const availableWidth = entry.contentRect.width - 32; 
        setScale(Math.min(1, availableWidth / 600));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 w-full overflow-hidden">
      <div className="p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-center">
        <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Circuit Diagram: LCD I2C</h3>
        <Zap size={14} className="text-amber-500" />
      </div>
      <div ref={containerRef} className="w-full pt-8 pb-8 flex justify-center items-start overflow-hidden bg-zinc-950/30">
        <div 
          className="relative w-[600px] h-[300px] flex-shrink-0 origin-top"
          style={{
            transform: `scale(${scale})`,
            marginBottom: `-${300 - (300 * scale)}px`
          }}
        >
          <style>
             {`
              @keyframes flowAnim {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
              .flow-power { stroke-dasharray: 4 4; animation: flowAnim 1s linear infinite; }
              .flow-gnd { stroke-dasharray: 4 4; animation: flowAnim 1.5s linear infinite reverse; }
              .flow-data { stroke-dasharray: 4 4; animation: flowAnim 2s linear infinite; }
             `}
          </style>

          <svg width="600" height="300" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
            {/* VCC to LCD */}
            <path d="M 200 130 L 380 130" stroke="#ef4444" strokeWidth="2" fill="none" className="flow-power" />
            <text x="290" y="120" fill="#ef4444" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">5V</text>

            {/* GND to LCD */}
             <path d="M 200 160 L 380 160" stroke="#3f3f46" strokeWidth="2" fill="none" className="flow-gnd" />
             <text x="290" y="150" fill="#a1a1aa" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">GND</text>
            
             {/* SDA to LCD */}
             <path d="M 200 190 L 380 190" stroke="#3b82f6" strokeWidth="2" fill="none" className="flow-data" />
             <text x="290" y="180" fill="#3b82f6" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">A4 (SDA)</text>
             
             {/* SCL to LCD */}
             <path d="M 200 220 L 380 220" stroke="#eab308" strokeWidth="2" fill="none" className="flow-data" />
             <text x="290" y="210" fill="#eab308" fontSize="10" fontFamily="monospace" textAnchor="middle" stroke="#09090b" strokeWidth="3" paintOrder="stroke">A5 (SCL)</text>

          </svg>

          {/* Arduino Side */}
          <div className="absolute w-[160px] h-[160px] bg-zinc-950 border border-zinc-700 rounded-xl p-3 flex flex-col shadow-[0_0_15px_rgba(245,158,11,0.05)] z-10" style={{ left: '40px', top: '90px' }}>
            <div className="flex items-center gap-2 mb-2 justify-center">
              <Cpu size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Arduino Uno</span>
            </div>
            
            {/* Exactly align with y=130, 160, 190, 220. Box top is 90. 130 is 40 from top */}
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-end"><span className="text-[10px] text-red-500 font-mono">5V</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-end"><span className="text-[10px] text-zinc-500 font-mono">GND</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-end"><span className="text-[10px] text-blue-400 font-mono">A4</span></div></div>
            <div className="absolute w-full px-2 right-0 -translate-y-1/2" style={{ top: '130px' }}><div className="flex justify-end"><span className="text-[10px] text-yellow-500 font-mono">A5</span></div></div>
          </div>

          {/* LCD 16x2 */}
          <div className="absolute w-[160px] h-[160px] bg-[#0f172a] border-2 border-[#1e293b] rounded-xl flex flex-col items-center shadow-[0_0_20px_rgba(56,189,248,0.1)] z-10 overflow-hidden" style={{ left: '380px', top: '90px' }}>
             <div className="w-full bg-[#1e293b] px-3 py-2 border-b border-[#334155] flex justify-between items-center z-20">
               <span className="text-[9px] font-bold text-sky-400 tracking-wider">LCD 16x2 I2C</span>
               <Monitor size={12} className="text-sky-500" />
             </div>

             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '40px' }}><div className="flex justify-start"><span className="text-[10px] text-red-500 font-mono font-bold bg-[#0f172a]/80 rounded px-1">VCC</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '70px' }}><div className="flex justify-start"><span className="text-[10px] text-zinc-400 font-mono font-bold bg-[#0f172a]/80 rounded px-1">GND</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '100px' }}><div className="flex justify-start"><span className="text-[10px] text-blue-400 font-mono font-bold bg-[#0f172a]/80 rounded px-1">SDA</span></div></div>
             <div className="absolute w-full px-3 left-0 z-10 -translate-y-1/2" style={{ top: '130px' }}><div className="flex justify-start"><span className="text-[10px] text-yellow-500 font-mono font-bold bg-[#0f172a]/80 rounded px-1">SCL</span></div></div>
          </div>

        </div>
      </div>
    </div>
  )
}

const EquipmentList = ({ onBack, activeTopicIndex }: { onBack: () => void, activeTopicIndex: number }) => {
  const equipment = vivaData[activeTopicIndex].equipment;
  const wiring = vivaData[activeTopicIndex].wiring;

  return (
    <div className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto max-w-4xl mx-auto w-full relative">
       <button 
        onClick={onBack}
        className="absolute top-0 right-8 z-20 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 font-medium md:flex hidden items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 transition-all shadow-lg bg-zinc-950/80 backdrop-blur-md"
      >
        <X size={18} /> Exit
      </button>

      <button 
        onClick={onBack}
        className="text-zinc-500 hover:text-zinc-300 font-medium flex items-center gap-2 px-3 py-2 rounded-lg transition-colors w-fit mb-8 md:hidden"
      >
        <ChevronLeft size={20} /> Back to Terminal
      </button>

       <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1"
      >
        <div className="mb-8">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Hardware Context</h2>
          <h1 className="text-3xl font-light text-zinc-100">Components & Wiring</h1>
          <p className="text-amber-500 text-sm mt-2 font-mono">FOR: {vivaData[activeTopicIndex].topic.toUpperCase()}</p>
        </div>

        {vivaData[activeTopicIndex].aim && (
          <div className="mb-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px] mb-4">Aim</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{vivaData[activeTopicIndex].aim}</p>
          </div>
        )}

        {vivaData[activeTopicIndex].theory && (
          <div className="mb-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px] mb-4">Theory</h3>
            <div className="text-zinc-300 text-sm leading-relaxed space-y-4">
               {vivaData[activeTopicIndex].theory.split('\n\n').map((paragraph, idx) => (
                 <p key={idx}>{paragraph}</p>
               ))}
            </div>
          </div>
        )}

        {vivaData[activeTopicIndex].procedure && (
          <div className="mb-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px] mb-4">Procedure</h3>
            <ol className="list-decimal list-inside text-zinc-300 text-sm space-y-3 pl-2">
              {vivaData[activeTopicIndex].procedure.map((step, idx) => (
                <li key={idx} className="leading-relaxed">{step}</li>
              ))}
            </ol>
          </div>
        )}

        {equipment.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="p-6 md:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col h-full">
              <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px] mb-6">Required Equipment</h3>
              <ul className="flex flex-col gap-5 flex-1 mb-6">
                 {equipment.map((item, index) => (
                    <li key={index} className="flex items-center gap-4 text-sm">
                      <div className={`w-2 h-2 rounded-full ${index % 2 === 0 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-zinc-700'}`}></div>
                      <span className={index % 2 === 0 ? 'text-zinc-300' : 'text-zinc-500'}>{item}</span>
                    </li>
                 ))}
              </ul>

              {vivaData[activeTopicIndex].jumperWires && (
                <div className="mt-auto border-t border-zinc-800 pt-6">
                  <h4 className="text-amber-500 text-xs font-mono mb-4">Jumper Wire Setup</h4>
                  
                  <div className="space-y-2 mb-4">
                    {vivaData[activeTopicIndex].jumperWires.map((wire, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm bg-zinc-950/50 p-2 rounded border border-zinc-800/50">
                        <span className="text-zinc-400 font-mono text-xs">{wire.type}</span>
                        <span className="text-zinc-300 font-bold">{wire.count}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm p-3 rounded-lg flex justify-between items-center">
                    <span className="font-medium text-xs uppercase tracking-wider">Total Required</span>
                    <span className="font-bold text-lg font-mono">
                      {vivaData[activeTopicIndex].jumperWires.reduce((acc, curr) => acc + curr.count, 0)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 md:p-8 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col h-full">
              <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px] mb-6">Wiring Guide</h3>
              
              {Object.entries(wiring).map(([sectionTitle, connections], secIdx) => (
                <div key={secIdx} className="mb-6 last:mb-0">
                  <h4 className="text-amber-500 text-xs font-mono mb-3">{sectionTitle}</h4>
                  <div className="grid grid-cols-[1fr_auto_1fr] md:grid-cols-[1fr_auto_1fr] gap-2 text-sm">
                    {connections.map((conn, i) => (
                      <div key={i} className="col-span-full grid grid-cols-[1fr_auto_1fr] items-center p-2 rounded-lg bg-zinc-950/50 border border-zinc-800/50">
                        <span className="text-zinc-300 font-mono text-xs text-right break-words">{conn.from}</span>
                        <div className="w-8 border-t border-dashed border-zinc-700 mx-2"></div>
                        <span className="text-zinc-400 font-mono text-xs break-words">{conn.to}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTopicIndex === 0 && <AssemblyDiagram activeTopicIndex={activeTopicIndex} />}
        {activeTopicIndex === 1 && (<><Session2DiagramLED activeTopicIndex={activeTopicIndex} /></>)}
        {activeTopicIndex === 2 && (<><Session3DiagramIR activeTopicIndex={activeTopicIndex} /><Session3DiagramUltrasonic activeTopicIndex={activeTopicIndex} /></>)}
        {activeTopicIndex === 3 && <Session4DiagramMotor activeTopicIndex={activeTopicIndex} />}
        
        {vivaData[activeTopicIndex].codes && (
          <div className="mt-8 space-y-6">
            {vivaData[activeTopicIndex].codes.map((codeBlock, idx) => (
              <div key={idx} className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                <div className="p-4 border-b border-zinc-800/50 flex flex-wrap gap-2 items-center justify-between">
                  <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">{codeBlock.title}</h3>
                  <p className="text-[10px] text-zinc-600 font-mono">Arduino C++</p>
                </div>
                <div className="p-6 overflow-x-auto bg-[#0d0d0d]">
                  <pre className="text-xs text-white font-mono leading-relaxed">
                    <code>{codeBlock.code}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Observation Table */}
        {vivaData[activeTopicIndex].observations && (
          <div className="mt-8 rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden text-sm">
            <div className="p-4 border-b border-zinc-800/50 flex items-center justify-between">
              <h3 className="text-zinc-500 uppercase tracking-widest font-bold text-[10px]">Observations</h3>
            </div>
            {Array.isArray(vivaData[activeTopicIndex].observations) && typeof vivaData[activeTopicIndex].observations[0] === 'string' ? (
              <div className="p-6">
                <ul className="list-decimal list-inside text-zinc-300 text-sm space-y-3 pl-2">
                  {(vivaData[activeTopicIndex].observations as string[]).map((obs, idx) => (
                    <li key={idx} className="leading-relaxed">{obs}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="overflow-x-auto p-0">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-950 border-b border-zinc-800/50 text-zinc-400">
                      <th className="px-6 py-4 font-medium text-xs uppercase tracking-wider">Action</th>
                      <th className="px-6 py-4 font-medium text-xs uppercase tracking-wider">Expected Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {(vivaData[activeTopicIndex].observations as {action: string, result: string}[]).map((obs, idx) => (
                      <tr key={idx} className="hover:bg-zinc-800/10 transition-colors">
                        <td className="px-6 py-4 font-mono text-zinc-300">{obs.action}</td>
                        <td className="px-6 py-4 text-zinc-400">{obs.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 mb-8">
          <p className="text-[10px] text-zinc-500 uppercase font-bold mb-2">Lab Assistant Tip</p>
          <p className="text-xs text-zinc-400 italic leading-relaxed">
            {activeTopicIndex === 0 
              ? "\"Remember: The L298N acts as the interface bridge between low-current logic and high-current hardware.\""
              : activeTopicIndex === 1 
                ? "\"Make sure the longer leg of the LED (anode) goes to the digital pin, and the shorter one goes to GND.\""
                : activeTopicIndex === 2
                  ? "\"Sensors like Ultrasonic use exact timing to calculate distance, so avoid long delay() blocking your code.\""
                  : "\"For PWM speed control, remember to use pins marked with a tilde (~), like D5 and D6.\""}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default EquipmentList;
