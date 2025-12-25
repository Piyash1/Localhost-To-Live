import { cn } from "@/lib/utils";
import { 
  PackageIcon, 
  ClockIcon, 
  CheckCircle2Icon, 
  XCircleIcon 
} from "lucide-react";

export default function StatsCard({
  all,
  approved,
  pending,
  rejected,
}: {
  all: number;
  approved: number;
  pending: number;
  rejected: number;
}) {
  const stats = [
    {
      label: "Total Products",
      count: all,
      color: "bg-primary/10",
      iconColor: "text-primary",
      icon: PackageIcon,
      borderColor: "border-primary/20",
    },
    {
      label: "Pending",
      count: pending,
      color: "bg-yellow-500/10 dark:bg-yellow-500/20",
      iconColor: "text-yellow-600 dark:text-yellow-500",
      icon: ClockIcon,
      borderColor: "border-yellow-500/20",
    },
    {
      label: "Approved",
      count: approved,
      color: "bg-green-500/10 dark:bg-green-500/20",
      iconColor: "text-green-600 dark:text-green-500",
      icon: CheckCircle2Icon,
      borderColor: "border-green-500/20",
    },
    {
      label: "Rejected",
      count: rejected,
      color: "bg-red-500/10 dark:bg-red-500/20",
      iconColor: "text-red-600 dark:text-red-500",
      icon: XCircleIcon,
      borderColor: "border-red-500/20",
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, count, color, iconColor, icon: Icon, borderColor }) => (
        <div 
          className={cn(
            "status-badge-card border-2 transition-all duration-200 hover:shadow-lg hover:scale-[1.02]",
            color,
            borderColor
          )} 
          key={label}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <div className={cn("p-2 rounded-lg", color)}>
              <Icon className={cn("size-4", iconColor)} />
            </div>
          </div>
          <p className="text-3xl font-bold tracking-tight">{count}</p>
        </div>
      ))}
    </div>
  );
}
