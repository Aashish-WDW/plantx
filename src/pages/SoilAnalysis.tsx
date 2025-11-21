import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Compass } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from "recharts";

export default function SoilAnalysis() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResult = {
      soilType: "Alluvial Loam",
      quality: "A",
      healthScore: 87,
      parameters: [
        { parameter: "pH", value: 90, fullMark: 100 },
        { parameter: "Nitrogen", value: 75, fullMark: 100 },
        { parameter: "Phosphorus", value: 82, fullMark: 100 },
        { parameter: "Potassium", value: 88, fullMark: 100 },
        { parameter: "Organic Matter", value: 78, fullMark: 100 },
        { parameter: "Moisture", value: 85, fullMark: 100 },
      ],
      strengths: [
        "Excellent pH balance (6.8)",
        "High potassium content",
        "Good water retention capacity",
        "Adequate organic matter"
      ],
      improvements: [
        "Increase nitrogen levels through organic amendments",
        "Add more compost to boost organic matter",
        "Consider crop rotation with legumes"
      ],
      suitableCrops: ["Rice", "Wheat", "Cotton", "Vegetables", "Sugarcane"]
    };

    setResult(mockResult);
    setLoading(false);
    
    toast({
      title: "Analysis Complete",
      description: `Soil Quality: Grade ${mockResult.quality} (${mockResult.healthScore}/100)`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Soil Analysis</h1>
        <p className="text-muted-foreground">Comprehensive soil health assessment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Soil Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>pH Level</Label>
              <Input type="number" placeholder="6.8" defaultValue="6.8" step="0.1" />
            </div>

            <div>
              <Label>Nitrogen (kg/ha)</Label>
              <Input type="number" placeholder="45" defaultValue="45" />
            </div>

            <div>
              <Label>Phosphorus (kg/ha)</Label>
              <Input type="number" placeholder="38" defaultValue="38" />
            </div>

            <div>
              <Label>Potassium (kg/ha)</Label>
              <Input type="number" placeholder="42" defaultValue="42" />
            </div>

            <div>
              <Label>Organic Matter (%)</Label>
              <Input type="number" placeholder="2.8" defaultValue="2.8" step="0.1" />
            </div>

            <div>
              <Label>Moisture Content (%)</Label>
              <Input type="number" placeholder="28" defaultValue="28" />
            </div>

            <div>
              <Label>Electrical Conductivity (dS/m)</Label>
              <Input type="number" placeholder="0.45" defaultValue="0.45" step="0.01" />
            </div>

            <Button 
              onClick={handleAnalyze} 
              disabled={loading}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4 mr-2" />
                  Analyze Soil
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="flex items-center justify-center h-96 text-muted-foreground">
                <p>Enter soil parameters to get analysis results</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-gradient-primary text-white">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-2">Soil Type</p>
                      <p className="text-xl font-bold">{result.soilType}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-accent text-accent-foreground">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-2">Quality Grade</p>
                      <p className="text-4xl font-bold">{result.quality}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-success text-success-foreground">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm mb-2">Health Score</p>
                      <p className="text-3xl font-bold">{result.healthScore}/100</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Soil Parameter Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <RadarChart data={result.parameters}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis dataKey="parameter" stroke="hsl(var(--foreground))" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                        <Radar 
                          name="Current Levels" 
                          dataKey="value" 
                          stroke="hsl(var(--primary))" 
                          fill="hsl(var(--primary))" 
                          fillOpacity={0.6} 
                        />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-success/5 border-success">
                    <CardHeader>
                      <CardTitle className="text-sm text-success">Strengths</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        {result.strengths.map((strength: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-success mt-1">✓</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-warning/5 border-warning">
                    <CardHeader>
                      <CardTitle className="text-sm text-warning">Areas for Improvement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        {result.improvements.map((improvement: string, index: number) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-warning mt-1">→</span>
                            <span>{improvement}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Suitable Crops</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {result.suitableCrops.map((crop: string) => (
                        <Badge key={crop} variant="outline" className="px-4 py-2 text-sm">
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
