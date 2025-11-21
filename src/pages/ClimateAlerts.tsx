import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, CloudRain, Sun, Wind, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const weatherData = [
  { date: "Nov 21", temp: 28, rainfall: 0 },
  { date: "Nov 22", temp: 29, rainfall: 2 },
  { date: "Nov 23", temp: 27, rainfall: 5 },
  { date: "Nov 24", temp: 26, rainfall: 8 },
  { date: "Nov 25", temp: 24, rainfall: 45 },
  { date: "Nov 26", temp: 25, rainfall: 35 },
  { date: "Nov 27", temp: 27, rainfall: 12 },
];

const alerts = [
  {
    title: "Heavy Rainfall Expected",
    date: "Nov 25-26, 2024",
    severity: "High",
    icon: CloudRain,
    description: "45-35mm rainfall expected. Ensure proper drainage systems are in place.",
    action: "Postpone irrigation and pesticide application",
  },
  {
    title: "Temperature Drop",
    date: "Nov 24-25, 2024",
    severity: "Moderate",
    icon: Wind,
    description: "Temperature may drop to 24°C. Monitor young crops for cold stress.",
    action: "Consider protective measures for sensitive crops",
  },
  {
    title: "Clear Skies Ahead",
    date: "Nov 27-30, 2024",
    severity: "Low",
    icon: Sun,
    description: "Favorable conditions for field operations and harvesting.",
    action: "Optimal time for outdoor farm activities",
  },
];

const riskColors = {
  High: "bg-destructive/10 text-destructive border-destructive",
  Moderate: "bg-warning/10 text-warning border-warning",
  Low: "bg-success/10 text-success border-success",
};

export default function ClimateAlerts() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Climate & Weather Alerts</h1>
        <p className="text-muted-foreground">Real-time weather monitoring and risk assessment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg">Current Weather</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-accent flex items-center justify-center shadow-glow">
                <Sun className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="text-center mb-4">
              <p className="text-4xl font-bold">28°C</p>
              <p className="text-muted-foreground">Partly Cloudy</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-muted-foreground">Humidity</p>
                <p className="font-semibold">68%</p>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <p className="text-muted-foreground">Wind</p>
                <p className="font-semibold">12 km/h</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weatherData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }} 
                />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="temp" 
                  stroke="hsl(var(--warning))" 
                  strokeWidth={2}
                  name="Temperature (°C)"
                  dot={{ fill: "hsl(var(--warning))", r: 4 }}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="rainfall" 
                  stroke="hsl(var(--info))" 
                  strokeWidth={2}
                  name="Rainfall (mm)"
                  dot={{ fill: "hsl(var(--info))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Active Alerts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {alerts.map((alert, index) => (
            <Card 
              key={index} 
              className={`animate-fade-in transition-all hover:shadow-lg hover:-translate-y-1 border-2 ${
                riskColors[alert.severity as keyof typeof riskColors]
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    alert.severity === "High" ? "bg-destructive/20" :
                    alert.severity === "Moderate" ? "bg-warning/20" :
                    "bg-success/20"
                  }`}>
                    <alert.icon className={`w-6 h-6 ${
                      alert.severity === "High" ? "text-destructive" :
                      alert.severity === "Moderate" ? "text-warning" :
                      "text-success"
                    }`} />
                  </div>
                  <Badge variant="outline" className={riskColors[alert.severity as keyof typeof riskColors]}>
                    {alert.severity} Risk
                  </Badge>
                </div>

                <h3 className="font-bold text-lg mb-1">{alert.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{alert.date}</p>
                <p className="text-sm mb-3">{alert.description}</p>
                
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Recommended Action</p>
                  <p className="text-sm font-medium">{alert.action}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
