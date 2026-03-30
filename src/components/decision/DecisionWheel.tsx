"use client";
import { useState } from "react";
import { Option } from "@/lib/types";
import { motion, useAnimation } from "framer-motion";
import { Sparkles, RefreshCcw, Trophy } from "lucide-react";

interface DecisionWheelProps {
  options: Option[];
}

export default function DecisionWheel({ options }: DecisionWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Option | null>(null);
  const controls = useAnimation();

  const spin = async () => {
    if (isSpinning || options.length < 2) return;
    setIsSpinning(true);
    setWinner(null);
    const extraSpins = 5 + Math.random() * 5;
    const finalRotation = extraSpins * 360 + Math.random() * 360;
    await controls.start({ rotate: finalRotation, transition: { duration: 4, ease: "circOut" } });
    const normalizedRotation = finalRotation % 360;
    const sliceAngle = 360 / options.length;
    const winnerIdx = Math.floor((360 - normalizedRotation) / sliceAngle) % options.length;
    setWinner(options[winnerIdx]);
    setIsSpinning(false);
  };

  const reset = () => { controls.set({ rotate: 0 }); setWinner(null); };

  const colors = ["fill-indigo-500", "fill-purple-500", "fill-blue-500", "fill-pink-500", "fill-violet-500", "fill-indigo-400", "fill-purple-400"];

  return (
    <div className="bg-card border rounded-3xl p-8 flex flex-col items-center space-y-8 shadow-sm">
      <div className="text-center space-y-2">
        <h3 className="text-xl font-bold flex items-center justify-center gap-2">
          <RefreshCcw className="h-5 w-5 text-primary" /> The Wheel of Fate
        </h3>
        <p className="text-sm text-muted-foreground italic">Let the universe choose for you.</p>
      </div>

      <div className="relative w-72 h-72">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-4 h-8 bg-foreground rounded-full shadow-lg" />
        </div>

        <motion.div animate={controls} className="w-full h-full rounded-full border-4 border-background shadow-[0_0_50px_rgba(0,0,0,0.1)] relative overflow-hidden" style={{ transformOrigin: "center center" }}>
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {options.map((_, idx) => {
              const start = (idx * 360) / options.length;
              const end = ((idx + 1) * 360) / options.length;
              const x1 = 50 + 50 * Math.cos((Math.PI * start) / 180);
              const y1 = 50 + 50 * Math.sin((Math.PI * start) / 180);
              const x2 = 50 + 50 * Math.cos((Math.PI * end) / 180);
              const y2 = 50 + 50 * Math.sin((Math.PI * end) / 180);
              return <path key={idx} d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`} className={colors[idx % colors.length]} />;
            })}
          </svg>
          {options.map((option, idx) => {
            const angle = (idx * 360) / options.length + 360 / (options.length * 2);
            return (
              <div key={idx} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center text-[8px] font-bold text-white px-8 pointer-events-none uppercase tracking-tighter" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
                <div className="truncate">{option.name}</div>
              </div>
            );
          })}
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-background rounded-full border-4 border-primary z-10 shadow-lg" />
      </div>

      <div className="w-full flex flex-col gap-4">
        {winner ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1.05, opacity: 1 }} className="bg-primary text-primary-foreground p-6 rounded-2xl text-center space-y-2 shadow-xl shadow-primary/20">
            <Trophy className="h-8 w-8 mx-auto mb-2 animate-bounce" />
            <p className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70">The Universe Chooses:</p>
            <h4 className="text-2xl font-black">{winner.name}</h4>
            <button onClick={reset} className="text-xs underline text-primary-foreground/50 hover:text-primary-foreground">Reset Wheel</button>
          </motion.div>
        ) : (
          <button disabled={isSpinning || options.length < 2} onClick={spin} className="w-full flex items-center justify-center gap-2 bg-foreground text-background p-5 rounded-2xl font-bold text-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50">
            {isSpinning ? <RefreshCcw className="h-5 w-5 animate-spin" /> : <><Sparkles className="h-5 w-5" /> Spin The Wheel</>}
          </button>
        )}
      </div>
    </div>
  );
}
