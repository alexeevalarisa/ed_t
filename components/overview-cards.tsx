"use client";

import { TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface OverviewCardsProps {
  viralityScore: number | undefined;
  isLoading: boolean;
}

export function OverviewCards({ viralityScore, isLoading }: OverviewCardsProps) {
  if (isLoading || viralityScore === undefined) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="p-5 sm:p-6">
          <Skeleton className="mb-4 h-4 w-24" />
          <Skeleton className="h-12 w-20" />
        </div>
      </div>
    );
  }

  const score = viralityScore;
  const percentage = (score / 10) * 100;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between p-5 sm:p-6">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Балл виральности
            </span>
          </div>
          <p className="text-5xl font-black tracking-tight text-foreground sm:text-6xl">
            {score.toFixed(1)}
            <span className="ml-1.5 text-xl font-medium text-muted-foreground">
              / 10
            </span>
          </p>
        </div>
        {/* Progress ring visualization */}
        <div className="relative h-24 w-24 sm:h-28 sm:w-28">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-muted"
            />
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={`${percentage}, 100`}
              className="text-primary"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-foreground sm:text-xl">
              {Math.round(percentage)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
