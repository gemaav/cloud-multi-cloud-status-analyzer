import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ServiceStatus } from '@shared/types';
interface StatusBadgeProps {
  status: ServiceStatus;
  className?: string;
  showDot?: boolean;
}
export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const styles = {
    operational: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20",
    degraded: "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20",
    outage: "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20",
  };
  const dotColors = {
    operational: "bg-emerald-500",
    degraded: "bg-amber-500",
    outage: "bg-rose-500",
  };
  return (
    <Badge 
      variant="outline" 
      className={cn(
        "font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 flex items-center gap-1.5 transition-all duration-300",
        styles[status],
        className
      )}
    >
      {showDot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            dotColors[status]
          )}></span>
          <span className={cn(
            "relative inline-flex rounded-full h-1.5 w-1.5",
            dotColors[status]
          )}></span>
        </span>
      )}
      {status}
    </Badge>
  );
}