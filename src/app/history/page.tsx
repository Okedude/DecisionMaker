"use client";
import { useState, useEffect } from "react";
import { getDecisions } from "@/lib/store";
import { Decision, CATEGORIES } from "@/lib/types";
import { Calendar, LayoutGrid, ArrowRight, History, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function HistoryPage() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    setDecisions(getDecisions());
  }, []);

  const filtered = decisions.filter(d => filter === "all" || d.status === filter);

  return (
    <div className="max-w-6xl mx-auto py-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Decision History</h1>
          <p className="text-muted-foreground text-lg italic">
            Review your past choices and track your decision-making journey.
          </p>
        </div>
        
        <div className="flex items-center gap-2 border rounded-2xl p-1 bg-card shadow-sm w-fit">
          {[
            { id: "all", label: "All", icon: History },
            { id: "active", label: "Active", icon: Clock },
            { id: "completed", label: "Completed", icon: CheckCircle },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                filter === item.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((decision, idx) => (
            <motion.div
              key={decision.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link href={`/decision/${decision.id}`}>
                <div className="group relative rounded-3xl border bg-card hover:border-primary/50 transition-all p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2 rounded-xl bg-indigo-500/10 text-2xl">
                      {CATEGORIES.find(c => c.value === decision.category)?.emoji || "🔮"}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg border",
                      decision.status === "completed" 
                        ? "bg-green-500/10 text-green-500 border-green-500/20" 
                        : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                    )}>
                      {decision.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{decision.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-6 italic flex-grow">
                    {decision.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(decision.createdAt).toLocaleDateString()}
                    </div>
                    <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 text-primary" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-card rounded-[3rem] border border-dashed border-muted-foreground/20">
          <History className="h-16 w-16 text-muted-foreground/30 mb-6" />
          <h2 className="text-2xl font-bold mb-2 text-muted-foreground">No decisions found</h2>
          <p className="text-muted-foreground italic">Your journey of choices starts here.</p>
        </div>
      )}
    </div>
  );
}
