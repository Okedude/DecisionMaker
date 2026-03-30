"use client";
import { useState, useEffect } from "react";
import { getDecisions, toggleFavorite } from "@/lib/store";
import { Decision, CATEGORIES } from "@/lib/types";
import { Star, Calendar, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function FavoritesPage() {
  const [decisions, setDecisions] = useState<Decision[]>([]);

  const loadFavorites = () => {
    const all = getDecisions();
    setDecisions(all.filter(d => d.isFavorite));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleToggleFav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    toggleFavorite(id);
    loadFavorites();
  };

  return (
    <div className="max-w-6xl mx-auto py-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight flex items-center gap-4">
          Favorite Decisions
          <Heart className="h-8 w-8 text-rose-500 fill-rose-500/20" />
        </h1>
        <p className="text-muted-foreground text-lg italic">
          Your most important choices, all in one place.
        </p>
      </div>

      {decisions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {decisions.map((decision, idx) => (
              <motion.div
                key={decision.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Link href={`/decision/${decision.id}`}>
                  <div className="group relative rounded-3xl border bg-card hover:border-amber-500/50 transition-all p-6 flex flex-col h-full shadow-lg shadow-amber-500/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="p-2 rounded-xl bg-amber-500/10 text-2xl">
                        {CATEGORIES.find(c => c.value === decision.category)?.emoji || "🔮"}
                      </span>
                      <button
                        onClick={(e) => handleToggleFav(e, decision.id)}
                        className="p-2 rounded-xl bg-amber-500/10 text-amber-500 hover:scale-110 transition-transform"
                      >
                        <Star className="h-5 w-5 fill-current" />
                      </button>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-amber-500 transition-colors">{decision.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-6 italic flex-grow">
                      {decision.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(decision.createdAt).toLocaleDateString()}
                      </div>
                      <ArrowRight className="h-4 w-4 text-amber-500" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-card rounded-[3rem] border border-dashed border-amber-500/20">
          <Star className="h-16 w-16 text-amber-500/30 mb-6" />
          <h2 className="text-2xl font-bold mb-2 text-muted-foreground">No favorites yet</h2>
          <p className="text-muted-foreground italic text-center max-w-xs">
            Star your most critical decisions to see them shine here.
          </p>
        </div>
      )}
    </div>
  );
}
