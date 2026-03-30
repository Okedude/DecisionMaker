"use client";
import { useState } from "react";
import { Decision } from "@/lib/types";
import { Brain, Sparkles, AlertTriangle, Lightbulb, MessageSquare, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AIAnalysisProps {
  decision: Decision;
}

export default function AIAnalysis({ decision }: AIAnalysisProps) {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const fetchAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8 shadow-2xl relative overflow-hidden group">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-400">
            <Brain className="h-6 w-6" />
            <h3 className="text-xl font-black uppercase tracking-widest italic">AI Decision Lab</h3>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Our AI engine analyzes your data, identifies hidden patterns, and weighs tradeoffs 
            to provide a comprehensive recommendation.
          </p>
        </div>
        <button
          onClick={fetchAnalysis}
          disabled={loading || decision.options.length < 2}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 group/btn h-fit min-w-[200px]"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Sparkles className="h-5 w-5 transition-transform group-hover/btn:rotate-12" />
              <span>Ask AI for Advice</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6"
          >
            <div className="space-y-4 p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-indigo-300 font-bold mb-2">
                <Lightbulb className="h-4 w-4" />
                Key Tradeoffs
              </div>
              <ul className="space-y-3">
                {analysis.tradeoffs?.map((t: string, i: number) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-indigo-500 mt-1">•</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <div className="flex items-center gap-2 text-indigo-300 font-bold mb-2">
                <Sparkles className="h-4 w-4" />
                Smart Suggestion
              </div>
              <p className="text-slate-200 text-sm leading-relaxed">
                {analysis.suggestion}
              </p>
              <div className="p-3 bg-indigo-600/20 rounded-xl border border-indigo-500/30 text-indigo-200 text-xs font-bold uppercase tracking-widest text-center italic">
                {analysis.recommendedOption} is the winner
              </div>
            </div>

            <div className="md:col-span-2 space-y-4 p-6 rounded-2xl bg-slate-800/50 border border-slate-700">
              <div className="flex items-center gap-2 text-amber-500 font-bold mb-2">
                <AlertTriangle className="h-4 w-4" />
                Risks to Consider
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.risks?.map((r: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-orange-500/5 border border-orange-500/10 text-xs text-slate-300">
                    <span className="p-1 rounded-full bg-orange-500/20" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!analysis && !loading && (
        <div className="py-12 flex flex-col items-center justify-center opacity-30 text-slate-500">
          <MessageSquare className="h-12 w-12 mb-4" />
          <p className="text-sm italic">Analysis will appear here...</p>
        </div>
      )}
    </div>
  );
}
