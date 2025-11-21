import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Beaker } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function FertilizerGuide() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleRecommend = async () => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResult = {
      fertilizer: "Urea + DAP Combo",
      npkRatio: "46:18:0 + DAP",
      dosage: "250 kg/ha (150 kg Urea + 100 kg DAP)",
      schedule: [
        { stage: "Basal Application", timing: "At planting", amount: "100 kg DAP" },
        { stage: "First Top Dressing", timing: "21 days after planting", amount: "75 kg Urea" },
        { stage: "Second Top Dressing", timing: "45 days after planting", amount: "75 kg Urea" },
      ],
      alternatives: [
        { name: "NPK 12:32:16", dosage: "200 kg/ha" },
        { name: "Ammonium Sulphate", dosage: "300 kg/ha" },
      ],
      costEstimate: "₹4,500 - ₹5,200 per hectare",
      notes: [
        "Apply fertilizer when soil moisture is adequate",
        "Split nitrogen application to reduce losses",
        "Incorporate organic matter for better results",
      ]
    };

    setResult(mockResult);
    setLoading(false);
    
    toast({
      title: "Recommendation Ready",
      description: `${mockResult.fertilizer} recommended`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Fertilizer Guide</h1>
        <p className="text-muted-foreground">Get personalized fertilizer recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="animate-fade-in">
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
                  <SelectItem value="corn">Corn</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Soil Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select soil type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alluvial">Alluvial</SelectItem>
                  <SelectItem value="black">Black Soil</SelectItem>
                  <SelectItem value="red">Red Soil</SelectItem>
                  <SelectItem value="sandy">Sandy Loam</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Current NPK Levels (kg/ha)</Label>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground">N</Label>
                  <Input type="number" placeholder="45" defaultValue="45" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">P</Label>
                  <Input type="number" placeholder="38" defaultValue="38" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">K</Label>
                  <Input type="number" placeholder="42" defaultValue="42" />
                </div>
              </div>
            </div>

            <div>
              <Label>Soil Moisture (%)</Label>
              <Input type="number" placeholder="65" defaultValue="65" />
            </div>

            <div>
              <Label>Previous Crop</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select previous crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="legumes">Legumes</SelectItem>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="none">None/Fallow</SelectItem>
                </SelectContent>
              </Select>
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
                  <Beaker className="w-4 h-4 mr-2" />
                  Get Recommendation
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>Fertilizer Recommendation</CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="flex items-center justify-center h-96 text-muted-foreground">
                <p>Fill in the parameters to get fertilizer recommendations</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-gradient-primary text-white">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-2">Recommended</p>
                      <p className="text-xl font-bold">{result.fertilizer}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-accent text-accent-foreground">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm opacity-90 mb-2">NPK Ratio</p>
                      <p className="text-xl font-bold">{result.npkRatio}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted">
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">Dosage</p>
                      <p className="text-sm font-bold text-foreground">{result.dosage}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Application Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {result.schedule.map((stage: any, index: number) => (
                        <div key={index} className="flex items-start gap-4 pb-4 last:pb-0 last:border-0 border-b border-border">
                          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{stage.stage}</h4>
                            <p className="text-sm text-muted-foreground mb-1">{stage.timing}</p>
                            <Badge variant="outline" className="mt-1">{stage.amount}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Alternative Options</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {result.alternatives.map((alt: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span className="font-medium">{alt.name}</span>
                          <Badge variant="outline">{alt.dosage}</Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Cost Estimate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center p-6 bg-gradient-accent rounded-lg text-white">
                        <p className="text-2xl font-bold">{result.costEstimate}</p>
                        <p className="text-sm opacity-90 mt-1">Per hectare</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-muted">
                  <CardHeader>
                    <CardTitle className="text-sm">Important Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {result.notes.map((note: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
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
