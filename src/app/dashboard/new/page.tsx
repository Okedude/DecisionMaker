"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateId, saveDecision } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import { ArrowLeft, Sparkles, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NewDecision() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("tech");
  const [deadline, setDeadline] = useState("");
  const [options, setOptions] = useState([{ name: "" }, { name: "" }]);

  const handleAddOption = () => {
    setOptions([...options, { name: "" }]);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, name: string) => {
    const newOptions = [...options];
    newOptions[index].name = name;
    setOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = generateId();
    saveDecision({
      id,
      title,
      description,
      category,
      deadline,
      createdAt: new Date().toISOString(),
      status: "active",
      isFavorite: false,
      options: options
        .filter((o) => o.name.trim() !== "")
        .map((o) => ({
          id: generateId(),
          name: o.name,
          description: "",
          pros: [],
          cons: [],
          ratings: {},
        })),
      criteria: [
        { id: generateId(), name: "Quality", weight: 0.5 },
        { id: generateId(), name: "Price", weight: 0.3 },
        { id: generateId(), name: "Fun", weight: 0.2 },
      ],
    });
    router.push(`/decision/${id}`);
  };

  return (
    <div className="w-full max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to Dashboard
      </Link>

      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Create a New Decision</h1>
        <p className="text-muted-foreground italic">What's on your mind? Let's break it down.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6 bg-card p-8 rounded-3xl border shadow-sm">
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Title</label>
            <input
              required
              type="text"
              placeholder="e.g. Which laptop should I buy?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-5 py-4 bg-background border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none text-lg transition-all"
            />
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Description</label>
            <textarea
              placeholder="Add more details about your choice..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 px-5 py-4 bg-background border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none resize-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-5 py-4 bg-background border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.emoji} {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Deadline (Optional)</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-5 py-4 bg-background border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Initial Options</label>
            <span className="text-xs text-muted-foreground">Minimum 2 required</span>
          </div>
          <div className="space-y-4">
            {options.map((option, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 group"
              >
                <div className="flex-1">
                  <input
                    required
                    type="text"
                    placeholder={`Option ${idx + 1}`}
                    value={option.name}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                    className="w-full px-5 py-4 bg-background border rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveOption(idx)}
                  disabled={options.length <= 2}
                  className="p-4 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-2xl transition-all disabled:opacity-0"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </motion.div>
            ))}
            <button
              type="button"
              onClick={handleAddOption}
              className="w-full flex items-center justify-center gap-2 p-4 border border-dashed rounded-2xl text-muted-foreground hover:text-foreground hover:bg-accent hover:border-solid transition-all"
            >
              <Plus className="h-5 w-5" />
              Add Option
            </button>
          </div>
        </div>

        <div className="pt-8">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground p-6 rounded-2xl font-bold text-xl hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20 group"
          >
            <span>Create Decision</span>
            <Sparkles className="h-6 w-6 transition-transform group-hover:rotate-12" />
          </button>
        </div>
      </form>
    </div>
  );
}
