"use client";
import { useState } from "react";
import { Option, Criterion } from "@/lib/types";
import { Plus, Trash2, ThumbsUp, ThumbsDown, Star, ChevronDown, ChevronUp, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface OptionCardProps {
  option: Option;
  criteria: Criterion[];
  category: string;
  onUpdate: (option: Option) => void;
  onDelete: () => void;
}

export default function OptionCard({ option, criteria, category, onUpdate, onDelete }: OptionCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [newPro, setNewPro] = useState("");
  const [newCon, setNewCon] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddPro = () => {
    if (newPro.trim()) {
      onUpdate({ ...option, pros: [...option.pros, newPro.trim()] });
      setNewPro("");
    }
  };

  const handleAddCon = () => {
    if (newCon.trim()) {
      onUpdate({ ...option, cons: [...option.cons, newCon.trim()] });
      setNewCon("");
    }
  };

  const handleRemovePro = (idx: number) => {
    onUpdate({ ...option, pros: option.pros.filter((_, i) => i !== idx) });
  };

  const handleRemoveCon = (idx: number) => {
    onUpdate({ ...option, cons: option.cons.filter((_, i) => i !== idx) });
  };

  const handleRatingChange = (criterionId: string, value: number) => {
    onUpdate({
      ...option,
      ratings: { ...option.ratings, [criterionId]: value },
    });
  };

  const handleGenerateAI = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/pros-cons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionName: option.name, category }),
      });
      const data = await res.json();
      if (data.pros || data.cons) {
        onUpdate({
          ...option,
          pros: [...new Set([...option.pros, ...(data.pros || [])])],
          cons: [...new Set([...option.cons, ...(data.cons || [])])],
        });
      }
    } catch (error) {
      console.error("Failed to generate pros/cons:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-card border rounded-3xl overflow-hidden shadow-sm transition-all hover:shadow-md h-fit">
      {/* Header */}
      <div className="p-6 border-b flex items-center justify-between bg-muted/30">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
            {option.name[0]}
          </div>
          <h3 className="text-xl font-bold">{option.name}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateAI}
            disabled={isGenerating}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 rounded-lg transition-all border border-indigo-500/20"
          >
            {isGenerating ? <Loader2 className="h-3.3 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            AI Assist
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
          >
            <Trash2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-muted-foreground hover:bg-accent rounded-lg transition-all"
          >
            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 space-y-6">
              {/* Ratings */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Criteria Ratings</h4>
                <div className="space-y-4">
                  {criteria.map((c) => (
                    <div key={c.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{c.name}</span>
                        <span className="text-muted-foreground">{option.ratings[c.id] || 0}/10</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={option.ratings[c.id] || 0}
                        onChange={(e) => handleRatingChange(c.id, parseInt(e.target.value))}
                        className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-green-500">
                    <ThumbsUp className="h-4 w-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Pros</h4>
                  </div>
                  <div className="space-y-2">
                    {option.pros.map((pro, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-green-500/5 border border-green-500/10 text-sm group">
                        <span>{pro}</span>
                        <button onClick={() => handleRemovePro(idx)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Add a pro..."
                        value={newPro}
                        onChange={(e) => setNewPro(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleAddPro()}
                        className="flex-1 text-sm bg-background border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      <button onClick={handleAddPro} className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-all">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-red-500">
                    <ThumbsDown className="h-4 w-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Cons</h4>
                  </div>
                  <div className="space-y-2">
                    {option.cons.map((con, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/10 text-sm group">
                        <span>{con}</span>
                        <button onClick={() => handleRemoveCon(idx)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Add a con..."
                        value={newCon}
                        onChange={(e) => setNewCon(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleAddCon()}
                        className="flex-1 text-sm bg-background border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      <button onClick={handleAddCon} className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
