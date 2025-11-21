import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Loader2, Sprout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function CropRecommendation() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [npk, setNpk] = useState({ n: 50, p: 50, k: 50 });
  const [ph, setPh] = useState([6.5]);
  const [rainfall, setRainfall] = useState([800]);
  const [temp, setTemp] = useState([25]);
  const [humidity, setHumidity] = useState([65]);
  const { toast } = useToast();

  const handleRecommend = async () => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResult = {
      crops: [
        {
          name: "Rice",
          suitability: 94.5,
          icon: "🌾",
          reason: "Excellent NPK balance and optimal pH for rice cultivation",
          estimatedYield: "4.8 tons/ha",
          growthPeriod: "120-150 days",
        },
        {
          name: "Cotton",
          suitability: 87.2,
          icon: "🌱",
          reason: "Good soil conditions with adequate rainfall pattern",
          estimatedYield: "2.2 tons/ha",
          growthPeriod: "150-180 days",
        },
        {
          name: "Sugarcane",
          suitability: 79.8,
          icon: "🎋",
          reason: "Suitable climate and sufficient water availability",
          estimatedYield: "65 tons/ha",
          growthPeriod: "12-18 months",
        },
      ],
    };

    setResult(mockResult);
    setLoading(false);
    
    toast({
      title: "Recommendations Ready",
      description: `Top recommendation: ${mockResult.crops[0].name} (${mockResult.crops[0].suitability}% suitable)`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Crop Recommendation</h1>
        <p className="text-muted-foreground">Get personalized crop suggestions based on soil and climate</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 animate-fade-in">
          <CardHeader>
            <CardTitle>Soil & Climate Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="flex justify-between mb-2">
                <span>Nitrogen (N)</span>
                <span className="text-primary font-medium">{npk.n} kg/ha</span>
              </Label>
              <Slider 
                value={[npk.n]} 
                onValueChange={(v) => setNpk({...npk, n: v[0]})}
                max={100}
                step={1}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Phosphorus (P)</span>
                <span className="text-primary font-medium">{npk.p} kg/ha</span>
              </Label>
              <Slider 
                value={[npk.p]} 
                onValueChange={(v) => setNpk({...npk, p: v[0]})}
                max={100}
                step={1}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Potassium (K)</span>
                <span className="text-primary font-medium">{npk.k} kg/ha</span>
              </Label>
              <Slider 
                value={[npk.k]} 
                onValueChange={(v) => setNpk({...npk, k: v[0]})}
                max={100}
                step={1}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Soil pH</span>
                <span className="text-primary font-medium">{ph[0]}</span>
              </Label>
              <Slider 
                value={ph} 
                onValueChange={setPh}
                min={4}
                max={9}
                step={0.1}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Rainfall (mm)</span>
                <span className="text-primary font-medium">{rainfall[0]}</span>
              </Label>
              <Slider 
                value={rainfall} 
                onValueChange={setRainfall}
                max={2000}
                step={10}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Temperature (°C)</span>
                <span className="text-primary font-medium">{temp[0]}</span>
              </Label>
              <Slider 
                value={temp} 
                onValueChange={setTemp}
                max={45}
                step={1}
              />
            </div>

            <div>
              <Label className="flex justify-between mb-2">
                <span>Humidity (%)</span>
                <span className="text-primary font-medium">{humidity[0]}</span>
              </Label>
              <Slider 
                value={humidity} 
                onValueChange={setHumidity}
                max={100}
                step={1}
              />
            </div>

            <Button 
              onClick={handleRecommend} 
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
                  <Sprout className="w-4 h-4 mr-2" />
                  Get Recommendations
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>Recommended Crops</CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="flex items-center justify-center h-96 text-muted-foreground">
                <p>Adjust parameters and click "Get Recommendations" to see results</p>
              </div>
            ) : (
              <div className="space-y-4">
                {result.crops.map((crop: any, index: number) => (
                  <Card 
                    key={crop.name} 
                    className={`transition-all hover:shadow-lg hover:-translate-y-1 ${
                      index === 0 ? "border-2 border-primary shadow-glow" : ""
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="text-4xl">{crop.icon}</div>
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              {crop.name}
                              {index === 0 && <Badge className="bg-primary">Best Match</Badge>}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">{crop.reason}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-primary">{crop.suitability}%</p>
                          <p className="text-xs text-muted-foreground">Suitability</p>
                        </div>
                      </div>

                      <Progress value={crop.suitability} className="mb-4" />

                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="bg-muted rounded-lg p-3">
                          <p className="text-xs text-muted-foreground mb-1">Estimated Yield</p>
                          <p className="font-semibold">{crop.estimatedYield}</p>
                        </div>
                        <div className="bg-muted rounded-lg p-3">
                          <p className="text-xs text-muted-foreground mb-1">Growth Period</p>
                          <p className="font-semibold">{crop.growthPeriod}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <div className="bg-muted rounded-lg p-4 mt-6">
                  <h4 className="font-semibold mb-2">Key Factors</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ NPK ratio is well-balanced for rice and cotton cultivation</li>
                    <li>✓ Soil pH level is optimal for most major crops</li>
                    <li>✓ Rainfall pattern supports water-intensive crops</li>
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
