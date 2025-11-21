import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const weeklySchedule = [
  { day: "Monday", date: "Nov 25", water: 45, duration: 180, time: "06:00 AM", status: "Required", priority: "high" },
  { day: "Tuesday", date: "Nov 26", water: 0, duration: 0, time: "-", status: "Skip", priority: "low" },
  { day: "Wednesday", date: "Nov 27", water: 38, duration: 150, time: "06:00 AM", status: "Required", priority: "medium" },
  { day: "Thursday", date: "Nov 28", water: 42, duration: 165, time: "06:00 AM", status: "Required", priority: "medium" },
  { day: "Friday", date: "Nov 29", water: 0, duration: 0, time: "-", status: "Skip", priority: "low" },
  { day: "Saturday", date: "Nov 30", water: 50, duration: 195, time: "06:00 AM", status: "Critical", priority: "high" },
  { day: "Sunday", date: "Dec 01", water: 35, duration: 140, time: "07:00 AM", status: "Required", priority: "medium" },
];

const statusColors = {
  Required: "bg-info/10 text-info border-info",
  Skip: "bg-muted text-muted-foreground border-border",
  Critical: "bg-destructive/10 text-destructive border-destructive",
};

const priorityColors = {
  high: "bg-destructive",
  medium: "bg-warning",
  low: "bg-success",
};

export default function IrrigationPlanner() {
  const totalWater = weeklySchedule.reduce((sum, day) => sum + day.water, 0);
  const avgWater = (totalWater / 7).toFixed(1);
  const efficiency = 92;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Irrigation Planner</h1>
        <p className="text-muted-foreground">Optimize water usage with smart scheduling</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Weekly</p>
                <p className="text-2xl font-bold">{totalWater} mm</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-info flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Daily Average</p>
                <p className="text-2xl font-bold">{avgWater} mm</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Efficiency</p>
              <p className="text-2xl font-bold mb-2">{efficiency}%</p>
              <Progress value={efficiency} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in bg-gradient-accent text-white">
          <CardContent className="p-6">
            <p className="text-sm opacity-90 mb-2">Water Savings</p>
            <p className="text-2xl font-bold">850 L</p>
            <p className="text-xs opacity-80 mt-1">vs traditional methods</p>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {weeklySchedule.map((schedule, index) => (
              <Card 
                key={schedule.day}
                className={`transition-all hover:shadow-md ${
                  schedule.status === "Critical" ? "border-2 border-destructive shadow-glow" : ""
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-center min-w-[80px]">
                        <p className="text-sm font-semibold">{schedule.day}</p>
                        <p className="text-xs text-muted-foreground">{schedule.date}</p>
                      </div>

                      <div className={`w-1 h-12 rounded-full ${priorityColors[schedule.priority as keyof typeof priorityColors]}`} />

                      <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Water Required</p>
                          <p className="font-semibold">{schedule.water > 0 ? `${schedule.water} mm` : "-"}</p>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Duration</p>
                          <p className="font-semibold">{schedule.duration > 0 ? `${schedule.duration} min` : "-"}</p>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Time</p>
                          <p className="font-semibold">{schedule.time}</p>
                        </div>

                        <div className="flex items-center">
                          <Badge 
                            variant="outline" 
                            className={statusColors[schedule.status as keyof typeof statusColors]}
                          >
                            {schedule.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg">Irrigation Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Water early morning (6-8 AM) to minimize evaporation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Skip irrigation on rainy days to conserve water</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Check soil moisture before irrigating</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Increase water on hot days or for critical growth stages</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg">Efficiency Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Water Use Efficiency</span>
                <span className="text-sm font-semibold">92%</span>
              </div>
              <Progress value={92} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Crop Water Requirement Met</span>
                <span className="text-sm font-semibold">95%</span>
              </div>
              <Progress value={95} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">System Performance</span>
                <span className="text-sm font-semibold">88%</span>
              </div>
              <Progress value={88} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
