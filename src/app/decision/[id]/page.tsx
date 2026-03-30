"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getDecision, saveDecision, deleteDecision, toggleFavorite, updateDecisionStatus } from "@/lib/store";
import { Decision, Option, Criterion, CATEGORIES } from "@/lib/types";
import { ArrowLeft, Trash2, Share2, Sparkles, LayoutGrid, RefreshCcw, BarChart3, HelpCircle, Star, Archive, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import OptionCard from "@/components/decision/OptionCard";
import CriteriaEditor from "@/components/decision/CriteriaEditor";
import ScoringOverview from "@/components/decision/ScoringOverview";
import DecisionWheel from "@/components/decision/DecisionWheel";
import ComparisonTable from "@/components/decision/ComparisonTable";
import AIAnalysis from "@/components/decision/AIAnalysis";
import { cn } from "@/lib/utils";

function BrainIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4 2V11a2.5 2.5 0 0 1 5 0v1.5H16a2.5 2.5 0 0 1 0 5h-1" />
    </svg>
  );
}

export default function DecisionPage() {
  const params = useParams();
  const router = useRouter();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [activeTab, setActiveTab] = useState<"options" | "analysis" | "wheel" | "comparison">("options");

  useEffect(() => {
    if (params.id) {
      const d = getDecision(params.id as string);
      if (d) setDecision(d);
    }
  }, [params.id]);

  if (!decision) return (
    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
      <BrainIcon className="h-12 w-12 text-muted-foreground mb-4" />
      <h2 className="text-xl font-bold">Loading decision data...</h2>
    </div>
  );

  const handleUpdateDecision = (updates: Partial<Decision>) => {
    const updated = { ...decision, ...updates };
    setDecision(updated);
    saveDecision(updated);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this decision?")) {
      deleteDecision(decision.id);
      router.push("/dashboard");
    }
  };

  const handleUpdateOption = (option: Option) => {
    const newOptions = decision.options.map((o) => (o.id === option.id ? option : o));
    handleUpdateDecision({ options: newOptions });
  };

  const handleToggleFav = () => {
    toggleFavorite(decision.id);
    const updated = getDecision(decision.id);
    if (updated) setDecision(updated);
  };

  const handleComplete = () => {
    const newStatus = decision.status === "completed" ? "active" : "completed";
    updateDecisionStatus(decision.id, newStatus);
    const updated = getDecision(decision.id);
    if (updated) setDecision(updated);
  };

  const handleShare = async () => {
    try {
      const { error } = await supabase
        .from("shared_decisions")
        .upsert({
          id: decision.id,
          title: decision.title,
          category: decision.category,
          data: decision,
          created_at: new Date().toISOString()
        });
      
      if (error) throw error;
      alert("Shared to public feed successfully! 🚀");
    } catch (err) {
      console.error("Sharing failed:", err);
      alert("Failed to share. Make sure 'shared_decisions' table exists in Supabase.");
    }
  };

  const handleRemoveOption = (id: string) => {
    if (decision.options.length > 2) {
      handleUpdateDecision({ options: decision.options.filter((o) => o.id !== id) });
    }
  };

  const totalWeight = decision.criteria.reduce((s, c) => s + c.weight, 0);
  const topCriterion = decision.criteria[0];

  return (
    <div className="w-full max-w-7xl space-y-8 pb-32">
      <div className="flex items-center justify-between gap-4">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-all group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleToggleFav}
            className={cn(
              "p-2.5 rounded-xl border transition-all",
              decision.isFavorite ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : "hover:bg-accent"
            )}
          >
            <Star className={cn("h-4 w-4", decision.isFavorite && "fill-current")} />
          </button>
          <button 
            onClick={handleComplete}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-sm font-medium",
              decision.status === "completed" ? "bg-green-500/10 text-green-500 border-green-500/20" : "hover:bg-accent"
            )}
          >
            {decision.status === "completed" ? <CheckCircle className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
            {decision.status === "completed" ? "Completed" : "Complete"}
          </button>
          <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-accent transition-all text-sm font-medium">
            <Share2 className="h-4 w-4" /> Share
          </button>
          <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-destructive/20 text-destructive hover:bg-destructive/10 transition-all text-sm font-medium">
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-indigo-500/10 text-3xl">
          {CATEGORIES.find(c => c.value === decision.category)?.emoji || "🔮"}
        </div>
        <div className="space-y-1">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">{decision.title}</h1>
          <p className="text-muted-foreground italic">{decision.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 border rounded-2xl p-1 bg-card shadow-sm w-fit">
        {[
          { id: "options", label: "Options", icon: LayoutGrid },
          { id: "analysis", label: "AI Lab", icon: Sparkles },
          { id: "comparison", label: "Compare", icon: BarChart3 },
          { id: "wheel", label: "Wheel", icon: RefreshCcw },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === "options" && (
              <motion.div key="options" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                <h2 className="text-2xl font-bold">Define Options</h2>
                <div className="grid grid-cols-1 gap-6">
                  {decision.options.map((option) => (
                    <OptionCard key={option.id} option={option} category={decision.category} criteria={decision.criteria} onUpdate={handleUpdateOption} onDelete={() => handleRemoveOption(option.id)} />
                  ))}
                </div>
              </motion.div>
            )}
            {activeTab === "analysis" && (
              <motion.div key="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                <AIAnalysis decision={decision} />
                <ScoringOverview decision={decision} />
              </motion.div>
            )}
            {activeTab === "comparison" && (
              <motion.div key="comparison" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                <h2 className="text-2xl font-bold">Side-by-Side Comparison</h2>
                <ComparisonTable decision={decision} />
              </motion.div>
            )}
            {activeTab === "wheel" && (
              <motion.div key="wheel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center pt-8">
                <div className="max-w-md w-full">
                  <DecisionWheel options={decision.options} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-8">
          <CriteriaEditor criteria={decision.criteria} onUpdate={(c) => handleUpdateDecision({ criteria: c })} />
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <HelpCircle className="h-12 w-12 text-indigo-500" />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="text-lg font-bold">Decision Lab Insight</h3>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                You have defined {decision.options.length} options with {decision.criteria.length} criteria.
                {topCriterion && totalWeight > 0 && (
                  <> Focus on <strong>{topCriterion.name}</strong> as it has the highest weight ({((topCriterion.weight / totalWeight) * 100).toFixed(0)}%).</>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
