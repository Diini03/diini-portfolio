import { Award, BarChart3, Briefcase, CheckCircle, Code2, Globe, GraduationCap, Rocket, Star, Users, type LucideIcon } from "lucide-react";
import { TerminalCard } from "./TerminalCard";
import { useContent } from "@/content/useContent";
import type { StatColor, StatIcon } from "@/content/types";

export const statIcons: Record<StatIcon, LucideIcon> = {
  chart: BarChart3,
  briefcase: Briefcase,
  graduation: GraduationCap,
  check: CheckCircle,
  star: Star,
  award: Award,
  code: Code2,
  users: Users,
  globe: Globe,
  rocket: Rocket,
};

export const statColors: Record<StatColor, string> = {
  primary: "text-primary",
  blue: "text-blue-500",
  purple: "text-purple-500",
  green: "text-green-500",
  pink: "text-pink-500",
  yellow: "text-yellow-500",
};

export function QuickStatsCard() {
  const { content } = useContent();
  const stats = content.home.stats;
  if (!stats.length) return null;
  return (
    <TerminalCard title="stats.json">
      <div className="grid grid-cols-2 gap-px bg-border/30">
        {stats.map((stat, i) => {
          const Icon = statIcons[stat.icon] ?? BarChart3;
          const color = statColors[stat.color] ?? "text-primary";
          return (
            <div key={i} className="flex flex-col items-center justify-center p-5 bg-card">
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <span className={`text-lg font-bold ${color}`}>{stat.value}</span>
              <span className="text-xs text-muted-foreground text-center">{stat.label}</span>
            </div>
          );
        })}
      </div>
    </TerminalCard>
  );
}
