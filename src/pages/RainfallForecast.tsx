import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";
import { CloudRain, TrendingUp, AlertCircle } from "lucide-react";

const forecastData = [
  { month: "December", predicted: 85, historical: 92, confidence: 88 },
  { month: "January", predicted: 45, historical: 52, confidence: 85 },
  { month: "February", predicted: 32, historical: 38, confidence: 82 },
  { month: "March", predicted: 120, historical: 108, confidence: 90 },
];

const insights = [
  {
    title: "Above Average Rainfall Expected",
    period: "March 2024",
    description: "Predicted rainfall 11% higher than historical average. Excellent conditions for kharif crop preparation.",
    severity: "positive",
  },
  {
    title: "Dry Period Ahead",
    period: "January-February 2024",
    description: "Below average rainfall expected. Plan irrigation accordingly and consider drought-resistant crop varieties.",
    severity: "warning",
  },
  {
    title: "Good Monsoon Onset",
    period: "December 2024",
    description: "Near-normal rainfall predicted. Suitable for winter crop cultivation and land preparation.",
    severity: "neutral",
  },
];

const severityStyles = {
  positive: "border-success bg-success/5",
  warning: "border-warning bg-warning/5",
  neutral: "border-info bg-info/5",
};

const severityIcons = {
  positive: TrendingUp,
  warning: AlertCircle,
  neutral: CloudRain,
};

export default function RainfallForecast() {
  const totalPredicted = forecastData.reduce((sum, month) => sum + month.predicted, 0);
  const totalHistorical = forecastData.reduce((sum, month) => sum + month.historical, 0);
  const variance = ((totalPredicted - totalHistorical) / totalHistorical * 100).toFixed(1);
  const avgConfidence = (forecastData.reduce((sum, month) => sum + month.confidence, 0) / forecastData.length).toFixed(0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Rainfall Forecast</h1>
        <p className="text-muted-foreground">4-month rainfall prediction with historical comparison</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <CloudRain className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Predicted Total</p>
                <p className="text-2xl font-bold">{totalPredicted} mm</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-info flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Historical Avg</p>
                <p className="text-2xl font-bold">{totalHistorical} mm</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Variance</p>
              <p className={`text-2xl font-bold ${Number(variance) > 0 ? "text-success" : "text-destructive"}`}>
                {Number(variance) > 0 ? "+" : ""}{variance}%
              </p>
              <Badge variant="outline" className="mt-1">
                {Number(variance) > 0 ? "Above" : "Below"} Average
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in bg-gradient-accent text-white">
          <CardContent className="p-6">
            <p className="text-sm opacity-90 mb-2">Avg Confidence</p>
            <p className="text-2xl font-bold">{avgConfidence}%</p>
            <p className="text-xs opacity-80 mt-1">Model accuracy</p>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>4-Month Rainfall Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--info))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--info))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: "Rainfall (mm)", angle: -90, position: "insideLeft" }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }} 
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stroke="hsl(var(--primary))" 
                fillOpacity={1}
                fill="url(#colorPredicted)" 
                strokeWidth={3}
                name="Predicted Rainfall"
              />
              <Area 
                type="monotone" 
                dataKey="historical" 
                stroke="hsl(var(--info))" 
                fillOpacity={1}
                fill="url(#colorHistorical)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Historical Average"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>Confidence Levels by Month</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis domain={[70, 100]} stroke="hsl(var(--muted-foreground))" label={{ value: "Confidence (%)", angle: -90, position: "insideLeft" }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="confidence" 
                stroke="hsl(var(--success))" 
                strokeWidth={3}
                dot={{ fill: "hsl(var(--success))", r: 5 }}
                name="Forecast Confidence"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-bold mb-4">Insights & Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, index) => {
            const Icon = severityIcons[insight.severity as keyof typeof severityIcons];
            return (
              <Card 
                key={index}
                className={`animate-fade-in transition-all hover:shadow-lg hover:-translate-y-1 border-2 ${
                  severityStyles[insight.severity as keyof typeof severityStyles]
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      insight.severity === "positive" ? "bg-success/20" :
                      insight.severity === "warning" ? "bg-warning/20" :
                      "bg-info/20"
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        insight.severity === "positive" ? "text-success" :
                        insight.severity === "warning" ? "text-warning" :
                        "text-info"
                      }`} />
                    </div>
                    <Badge variant="outline">
                      {insight.period}
                    </Badge>
                  </div>
                  <h3 className="font-bold mb-2">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
