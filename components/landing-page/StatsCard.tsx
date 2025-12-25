import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatsCard({
  icon: Icon,
  value,
  label,
  hasBorder,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
  hasBorder?: boolean;
}) {
  return (
    <div 
      className={cn(
        "space-y-3 p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-200 hover:scale-105",
        hasBorder && "sm:border-x sm:border-t-0 sm:border-b-0 border-x-0 border-y border-border/50 sm:border-y-0"
      )}
    >
      <div className="flex items-center justify-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="size-5 text-primary" />
        </div>
        <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          {value}
        </p>
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
