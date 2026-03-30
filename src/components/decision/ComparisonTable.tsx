"use client";
import { Decision } from "@/lib/types";
import { Check, X, Star, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonTableProps {
  decision: Decision;
}

export default function ComparisonTable({ decision }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto bg-card border rounded-3xl p-6 shadow-sm">
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr>
            <th className="p-4 bg-muted/50 rounded-tl-2xl font-bold uppercase tracking-wider text-muted-foreground w-48">
              Criteria
            </th>
            {decision.options.map((option, idx) => (
              <th
                key={option.id}
                className={cn(
                  "p-4 bg-muted/30 font-bold text-center",
                  idx === decision.options.length - 1 && "rounded-tr-2xl"
                )}
              >
                {option.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {decision.criteria.map((criterion) => (
            <tr key={criterion.id} className="hover:bg-muted/10 transition-colors">
              <td className="p-4 font-medium flex items-center justify-between">
                {criterion.name}
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase font-bold">
                  w: {criterion.weight.toFixed(1)}
                </span>
              </td>
              {decision.options.map((option) => {
                const rating = option.ratings[criterion.id] || 0;
                return (
                  <td key={option.id} className="p-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={cn(
                              "h-3 w-3",
                              rating >= s * 2
                                ? "fill-primary text-primary"
                                : "fill-muted text-muted"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {rating}/10
                      </span>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
          <tr>
            <td className="p-4 font-bold bg-muted/10">Pros Count</td>
            {decision.options.map((option) => (
              <td key={option.id} className="p-4 text-center font-bold text-green-500">
                +{option.pros.length}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold bg-muted/10">Cons Count</td>
            {decision.options.map((option) => (
              <td key={option.id} className="p-4 text-center font-bold text-red-500">
                -{option.cons.length}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
