"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { CATEGORIES } from "@/lib/types";
import { Share2, Globe, ArrowRight, User, MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SharedPage() {
  const [decisions, setDecisions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchShared = async () => {
      try {
        const { data, error } = await supabase
          .from("shared_decisions")
          .select("*")
          .order("created_at", { ascending: false });
        
        if (error) throw error;
        setDecisions(data || []);
      } catch (err) {
        console.error("Fetch failed:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShared();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight flex items-center gap-4">
            Public Decisions
            <Globe className="h-8 w-8 text-blue-500 animate-pulse" />
          </h1>
          <p className="text-muted-foreground text-lg italic">
            See what the world is deciding. Share your own to help others.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 rounded-[2.5rem] border bg-card animate-pulse" />
          ))}
        </div>
      ) : decisions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decisions.map((shared, idx) => (
            <motion.div
              key={shared.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="group relative rounded-[2.5rem] border bg-card hover:border-blue-500/50 transition-all p-8 flex flex-col h-full shadow-xl shadow-blue-500/5 overflow-hidden">
                <div className="absolute -right-4 -top-4 p-8 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
                
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <span className="p-3 rounded-2xl bg-blue-500/10 text-3xl">
                    {CATEGORIES.find(c => c.value === shared.category)?.emoji || "🔮"}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400 bg-blue-500/5 px-3 py-1 rounded-full border border-blue-500/20">
                    <Globe className="h-3 w-3" /> Public
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-3 group-hover:text-blue-500 transition-colors relative z-10 leading-tight">
                  {shared.title}
                </h3>
                
                <p className="text-sm text-muted-foreground line-clamp-3 mb-8 italic flex-grow relative z-10">
                  {shared.data?.description || "No description provided."}
                </p>

                <div className="flex items-center justify-between border-t border-blue-500/10 pt-6 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-blue-500/20">
                      AI
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Shared By</p>
                      <p className="text-xs font-bold">Anonymous Guest</p>
                    </div>
                  </div>
                  <button className="p-3 rounded-2xl bg-blue-500 text-white shadow-lg shadow-blue-500/30 hover:scale-110 active:scale-95 transition-all">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 bg-card rounded-[4rem] border border-dashed border-blue-500/20">
          <div className="p-6 rounded-full bg-blue-500/5 mb-8">
            <Share2 className="h-16 w-16 text-blue-500/30" />
          </div>
          <h2 className="text-3xl font-black mb-4">The Feed is Empty</h2>
          <p className="text-muted-foreground italic text-center max-w-sm mb-10">
            Be the first to share a decision and help build the collective wisdom of the Decision Helper community.
          </p>
          <Link href="/dashboard" className="bg-blue-500 text-white px-10 py-4 rounded-[2rem] font-black shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 hover:-translate-y-1 transition-all">
            Share Your First Choice
          </Link>
        </div>
      )}
    </div>
  );
}
