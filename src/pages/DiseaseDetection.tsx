import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Loader2, Camera, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

export default function DiseaseDetection() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleScan();
    }
  }, []);

  const handleScan = async () => {
    setScanning(true);
    setResult(null);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockResult = {
      disease: "Late Blight",
      crop: "Tomato",
      confidence: 92.4,
      severity: "High",
      symptoms: [
        "Dark, water-soaked lesions on leaves",
        "White mold growth on leaf undersides",
        "Brown spots spreading rapidly",
        "Wilting of affected plant parts"
      ],
      treatment: [
        "Remove and destroy infected plants immediately",
        "Apply copper-based fungicide (Bordeaux mixture)",
        "Improve air circulation between plants",
        "Avoid overhead watering",
        "Apply organic fungicides like neem oil"
      ],
      prevention: [
        "Plant resistant varieties when possible",
        "Maintain proper plant spacing",
        "Water at soil level, not on foliage",
        "Remove plant debris regularly",
        "Monitor plants daily for early signs"
      ]
    };

    setResult(mockResult);
    setScanning(false);
    
    toast({
      title: "Detection Complete",
      description: `${mockResult.disease} detected with ${mockResult.confidence}% confidence`,
      variant: mockResult.severity === "High" ? "destructive" : "default",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Disease Detection</h1>
        <p className="text-muted-foreground">AI-powered plant disease identification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Upload Plant Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
                dragActive 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {!scanning && !result && (
                <>
                  <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Drag & Drop Image</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    or click below to browse
                  </p>
                  <Button 
                    onClick={handleScan}
                    className="bg-gradient-primary hover:opacity-90"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Select Image
                  </Button>
                </>
              )}

              {scanning && (
                <div className="space-y-4">
                  <Loader2 className="w-16 h-16 mx-auto animate-spin text-primary" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Analyzing Image...</h3>
                    <p className="text-sm text-muted-foreground mb-4">AI is detecting disease patterns</p>
                    <Progress value={65} className="max-w-xs mx-auto" />
                  </div>
                </div>
              )}

              {result && (
                <div className="text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-success">✓ Detection Complete</Badge>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setResult(null);
                        setScanning(false);
                      }}
                    >
                      New Scan
                    </Button>
                  </div>
                  <div className="h-48 bg-gradient-accent rounded-lg flex items-center justify-center">
                    <Camera className="w-24 h-24 text-white opacity-50" />
                  </div>
                </div>
              )}
            </div>

            {result && (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-destructive/10 border-destructive">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Disease</p>
                      <p className="font-bold text-destructive">{result.disease}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-primary/10 border-primary">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Crop</p>
                      <p className="font-bold text-primary">{result.crop}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-info/10 border-info">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                      <p className="font-bold text-info">{result.confidence}%</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-warning/10 border-warning">
                    <CardContent className="p-4 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Severity</p>
                      <p className="font-bold text-warning">{result.severity}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          {result && (
            <>
              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-warning" />
                    Symptoms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.symptoms.map((symptom: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-destructive mt-1">•</span>
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="text-success">Treatment Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {result.treatment.map((step: string, index: number) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-success text-success-foreground flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card className="animate-fade-in bg-muted">
                <CardHeader>
                  <CardTitle className="text-sm">Preventive Measures</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {result.prevention.map((measure: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>{measure}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          )}

          {!result && (
            <Card className="animate-fade-in border-2 border-dashed">
              <CardContent className="p-8 text-center text-muted-foreground">
                <Camera className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Upload an image to see detection results</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
