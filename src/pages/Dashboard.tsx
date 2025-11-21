import { Tractor, Bug, TrendingUp, Droplets } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { WeatherWidget } from "@/components/dashboard/WeatherWidget";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

const stats = [
  {
    title: "Active Farms",
    value: "1,247",
    change: "+12%",
    icon: Tractor,
    trend: "up" as const,
  },
  {
    title: "Diseases Detected",
    value: "89",
    change: "-23%",
    icon: Bug,
    trend: "down" as const,
  },
  {
    title: "Avg Yield Improvement",
    value: "18%",
    change: "+5%",
    icon: TrendingUp,
    trend: "up" as const,
  },
  {
    title: "Water Saved",
    value: "2.3M L",
    change: "+34%",
    icon: Droplets,
    trend: "up" as const,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your farm overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeatherWidget />
        <RecentActivity />
      </div>
    </div>
  );
}
