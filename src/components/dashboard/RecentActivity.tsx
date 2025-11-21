import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const activities = [
  { 
    title: "Yield prediction completed", 
    time: "2 mins ago", 
    type: "success",
    details: "Rice - 4.8 tons/ha"
  },
  { 
    title: "High rainfall alert", 
    time: "15 mins ago", 
    type: "warning",
    details: "Expected: 45mm on Nov 25"
  },
  { 
    title: "Disease detected", 
    time: "1 hour ago", 
    type: "error",
    details: "Tomato Late Blight - 92.4%"
  },
  { 
    title: "Soil analysis updated", 
    time: "2 hours ago", 
    type: "success",
    details: "pH: 6.8, Quality: Grade A"
  },
];

const typeColors = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-destructive/10 text-destructive",
};

export function RecentActivity() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div 
              key={index} 
              className="flex items-start gap-3 pb-4 last:pb-0 last:border-0 border-b border-border"
            >
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === "success" ? "bg-success" :
                activity.type === "warning" ? "bg-warning" :
                "bg-destructive"
              }`} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{activity.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.details}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
              <Badge variant="outline" className={typeColors[activity.type as keyof typeof typeColors]}>
                {activity.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
