"use client";
import { Criterion } from "@/lib/types";
import { Plus, Trash2, Scale, Percent } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generateId } from "@/lib/store";
import { useState } from "react";

interface CriteriaEditorProps {
  criteria: Criterion[];
  onUpdate: (criteria: Criterion[]) => void;
}

export default function CriteriaEditor({ criteria, onUpdate }: CriteriaEditorProps) {
  const [newCriterionName, setNewCriterionName] = useState("");

  const handleAddCriterion = () => {
    if (newCriterionName.trim()) {
      const newCriterion: Criterion = {
        id: generateId(),
        name: newCriterionName.trim(),
        weight: 0.2, // Default weight
      };
      onUpdate([...criteria, newCriterion]);
      setNewCriterionName("");
    }
  };

  const handleRemoveCriterion = (id: string) => {
    if (criteria.length > 1) {
      onUpdate(criteria.filter((c) => c.id !== id));
    }
  };

  const handleWeightChange = (id: string, weight: number) => {
    onUpdate(
      criteria.map((c) => (c.id === id ? { ...c, weight } : c))
    );
  };

  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);

  return (
    <div className="bg-card border rounded-3xl p-8 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold">Decision Criteria</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
          <Percent className="h-3 w-3" />
          Total Weight: {totalWeight.toFixed(2)}
        </div>
      </div>

      <p className="text-sm text-muted-foreground italic">
        Define what matters most. Higher weights give more importance to that criterion in the final score.
      </p>

      <div className="space-y-4">
        <AnimatePresence>
          {criteria.map((c) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col gap-3 p-4 border rounded-2xl bg-muted/30 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{c.name}</span>
                <button
                  onClick={() => handleRemoveCriterion(c.id)}
                  disabled={criteria.length <= 1}
                  className="p-1 text-muted-foreground hover:text-destructive transition-colors disabled:opacity-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={c.weight}
                  onChange={(e) => handleWeightChange(c.id, parseFloat(e.target.value))}
                  className="flex-1 h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <span className="text-xs font-mono w-12 text-right">
                  {((c.weight / totalWeight) * 100).toFixed(0)}%
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 pt-4">
        <input
          type="text"
          placeholder="Add custom criterion..."
          value={newCriterionName}
          onChange={(e) => setNewCriterionName(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAddCriterion()}
          className="flex-1 px-4 py-3 bg-background border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
        />
        <button
          onClick={handleAddCriterion}
          className="p-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-lg shadow-primary/10"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
