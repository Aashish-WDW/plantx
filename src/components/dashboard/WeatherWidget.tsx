import { Cloud, Droplets, Wind, Sun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function WeatherWidget() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gradient-accent flex items-center justify-center shadow-glow">
              <Sun className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-3xl font-bold">28°C</p>
              <p className="text-sm text-muted-foreground">Partly Cloudy</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-info" />
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="text-sm font-medium">68%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-info" />
            <div>
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="text-sm font-medium">12 km/h</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-info" />
            <div>
              <p className="text-xs text-muted-foreground">Rain</p>
              <p className="text-sm font-medium">20%</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
