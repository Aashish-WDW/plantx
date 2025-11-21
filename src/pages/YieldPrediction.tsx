import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Loader2, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function YieldPrediction() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handlePredict = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResult = {
      predictedYield: 4.8,
      category: "High",
      confidence: 94.2,
      comparison: [
        { name: "Your Farm", value: 4.8, color: "hsl(var(--primary))" },
        { name: "State Avg", value: 3.6, color: "hsl(var(--info))" },
        { name: "National Avg", value: 3.2, color: "hsl(var(--muted))" },
      ],
    };

    setResult(mockResult);
    setLoading(false);
    
    toast({
      title: "Prediction Complete",
      description: `Predicted yield: ${mockResult.predictedYield} tons/ha`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Yield Prediction</h1>
        <p className="text-muted-foreground">Predict crop yield based on various parameters</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 animate-fade-in">
          <CardHeader>
            <CardTitle>Input Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Crop Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>State</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Area (hectares)</Label>
              <Input type="number" placeholder="10.5" defaultValue="10.5" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Temperature (°C)</Label>
                <Input type="number" placeholder="28" defaultValue="28" />
              </div>
              <div>
                <Label>Humidity (%)</Label>
                <Input type="number" placeholder="68" defaultValue="68" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Rainfall (mm)</Label>
                <Input type="number" placeholder="850" defaultValue="850" />
              </div>
              <div>
                <Label>Soil pH</Label>
                <Input type="number" placeholder="6.8" defaultValue="6.8" step="0.1" />
              </div>
            </div>

            <div>
              <Label>Organic Carbon (%)</Label>
              <Input type="number" placeholder="0.65" defaultValue="0.65" step="0.01" />
            </div>

            <Button 
              onClick={handlePredict} 
              disabled={loading}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Predicting...
                </>
              ) : (
                <>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Predict Yield
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>Prediction Results</CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="flex items-center justify-center h-96 text-muted-foreground">
                <p>Enter parameters and click "Predict Yield" to see results</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-gradient-primary text-white">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-1">Predicted Yield</p>
                      <p className="text-3xl font-bold">{result.predictedYield}</p>
                      <p className="text-sm opacity-90">tons/hectare</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-accent text-accent-foreground">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-1">Category</p>
                      <p className="text-3xl font-bold">{result.category}</p>
                      <Badge className="mt-2 bg-white/20">{result.confidence}%</Badge>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Confidence</p>
                      <p className="text-3xl font-bold text-foreground">{result.confidence}%</p>
                      <p className="text-sm text-success mt-2">High Accuracy</p>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Yield Comparison</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={result.comparison}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: "Yield (tons/ha)", angle: -90, position: "insideLeft" }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--card))", 
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }} 
                      />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {result.comparison.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-muted rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Insights</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Your predicted yield is 33% higher than state average</li>
                    <li>✓ Soil pH and organic carbon levels are optimal for rice cultivation</li>
                    <li>✓ Current weather conditions favor high yield potential</li>
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
