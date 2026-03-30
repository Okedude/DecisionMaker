"use client";
import { Plus, LayoutGrid, List, Search, ArrowRight, Calendar, Star } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getDecisions, toggleFavorite } from "@/lib/store";
import { Decision, CATEGORIES } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const refreshDecisions = () => {
    setDecisions(getDecisions());
  };

  useEffect(() => {
    refreshDecisions();
    setIsLoading(false);
  }, []);

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    toggleFavorite(id);
    refreshDecisions();
  };

  const filtered = decisions.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Decisions</h1>
          <p className="text-muted-foreground italic">Manage and track your active choices.</p>
        </div>
        <Link href="/dashboard/new" className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
          <Plus className="h-5 w-5" /> New Decision
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl border shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input type="text" placeholder="Search decisions..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
        </div>
        <div className="flex items-center gap-2 border rounded-xl p-1 bg-background">
          <button onClick={() => setView("grid")} className={cn("p-2 rounded-lg transition-all", view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent")}>
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button onClick={() => setView("list")} className={cn("p-2 rounded-lg transition-all", view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent")}>
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (<div key={i} className="h-48 rounded-2xl border bg-card animate-pulse" />))}
        </div>
      ) : filtered.length > 0 ? (
        <div className={cn(view === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4")}>
          <AnimatePresence>
            {filtered.map((decision, idx) => (
              <motion.div key={decision.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2, delay: idx * 0.05 }}>
                <div className="relative group">
                  <Link href={`/decision/${decision.id}`}>
                    <div className={cn("group relative rounded-2xl border bg-card hover:border-primary/50 transition-all p-6", view === "grid" ? "h-full flex flex-col" : "flex items-center justify-between")}>
                    <div className={cn("flex flex-col", view === "list" && "flex-row items-center gap-6 flex-1")}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="p-2 rounded-lg bg-indigo-500/10 text-xl">
                          {CATEGORIES.find(c => c.value === decision.category)?.emoji || "🔮"}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 capitalize">
                          {decision.category}
                        </span>
                      </div>
                      <button
                        onClick={(e) => handleToggleFavorite(e, decision.id)}
                        className={cn(
                          "absolute top-6 right-6 p-2 rounded-xl transition-all z-20 hover:scale-110 active:scale-95",
                          decision.isFavorite ? "bg-amber-500/10 text-amber-500" : "bg-muted text-muted-foreground opacity-0 group-hover:opacity-100"
                        )}
                      >
                        <Star className={cn("h-5 w-5", decision.isFavorite && "fill-current")} />
                      </button>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{decision.title}</h3>
                      {view === "grid" && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 flex-grow">{decision.description}</p>
                      )}
                    </div>
                    <div className={cn("flex items-center gap-4 text-xs text-muted-foreground mt-4", view === "list" && "mt-0 mr-8 min-w-[200px] justify-end flex-shrink-0")}>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-400" />
                        {new Date(decision.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <LayoutGrid className="h-3.5 w-3.5 text-purple-400" />
                        {decision.options.length} options
                      </div>
                    </div>
                    <div className={cn("absolute right-6 transition-all opacity-0 group-hover:opacity-100", view === "grid" ? "bottom-6" : "top-1/2 -translate-y-1/2")}>
                      <ArrowRight className="h-5 w-5 text-primary" />
                    </div>
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl border border-dashed">
          <div className="p-4 rounded-full bg-muted mb-4">
            <LayoutGrid className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-2">No decisions found</h2>
          <p className="text-muted-foreground mb-6">Create your first decision to get started.</p>
          <Link href="/dashboard/new" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all">
            <Plus className="h-5 w-5" /> Start Now
          </Link>
        </div>
      )}
    </div>
  );
}
