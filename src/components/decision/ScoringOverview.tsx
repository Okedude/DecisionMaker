"use client";
import { Decision, Option } from "@/lib/types";
import { Trophy, TrendingUp, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScoringOverviewProps {
  decision: Decision;
}

export default function ScoringOverview({ decision }: ScoringOverviewProps) {
  const calculateScore = (option: Option) => {
    let totalScore = 0;
    const totalWeight = decision.criteria.reduce((sum, c) => sum + c.weight, 0);
    decision.criteria.forEach((c) => {
      const rating = option.ratings[c.id] || 0;
      totalScore += rating * (c.weight / totalWeight);
    });
    return totalScore;
  };

  const scores = decision.options.map((option) => ({
    id: option.id, name: option.name, score: calculateScore(option),
  }));
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);
  const bestOption = sortedScores[0];

  return (
    <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-3xl p-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Trophy className="h-40 w-40 text-indigo-500" />
      </div>
      <div className="relative z-10 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Trophy className="h-5 w-5" />
            <h3 className="text-xl font-bold uppercase tracking-wider">Analysis Results</h3>
          </div>
          <p className="text-muted-foreground italic">Based on your priorities, here is how the options stack up.</p>
        </div>

        {bestOption && bestOption.score > 0 ? (
          <div className="space-y-8">
            <div className="bg-background/50 backdrop-blur border rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 border-primary/20 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-3xl shadow-lg shadow-primary/20 flex-shrink-0 animate-bounce">
                #1
              </div>
              <div className="flex-1 text-center md:text-left">
                <p className="text-sm font-bold text-primary uppercase tracking-wider mb-1">Recommended Choice</p>
                <h4 className="text-3xl font-black">{bestOption.name}</h4>
                <p className="text-muted-foreground mt-2 italic">Scores {bestOption.score.toFixed(1)}/10 across all criteria.</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-black text-primary drop-shadow-sm">
                  {((bestOption.score / 10) * 100).toFixed(0)}%
                </div>
                <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest mt-1">Match Score</p>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-3 w-3" /> Score Breakdown
              </h5>
              <div className="space-y-4">
                {sortedScores.map((s, idx) => (
                  <div key={s.id} className="space-y-2">
                    <div className="flex justify-between text-sm items-center">
                      <span className={cn("font-bold", idx === 0 && "text-primary")}>
                        {s.name} {idx === 0 && "\u{1F3C6}"}
                      </span>
                      <span className="font-mono">{s.score.toFixed(1)}/10</span>
                    </div>
                    <div className="h-3 w-full bg-muted rounded-full overflow-hidden border p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(s.score / 10) * 100}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className={cn("h-full rounded-full transition-all", idx === 0 ? "bg-primary" : "bg-muted-foreground/30")}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 bg-background/50 rounded-2xl border border-dashed text-center">
            <AlertCircle className="h-10 w-10 text-muted-foreground mb-4" />
            <h4 className="text-lg font-bold">Not enough data</h4>
            <p className="text-sm text-muted-foreground max-w-xs mt-2">
              Start rating your options on the criteria above to see the analysis results.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
