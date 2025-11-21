import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import YieldPrediction from "./pages/YieldPrediction";
import CropRecommendation from "./pages/CropRecommendation";
import ClimateAlerts from "./pages/ClimateAlerts";
import DiseaseDetection from "./pages/DiseaseDetection";
import FertilizerGuide from "./pages/FertilizerGuide";
import SoilAnalysis from "./pages/SoilAnalysis";
import IrrigationPlanner from "./pages/IrrigationPlanner";
import RainfallForecast from "./pages/RainfallForecast";
import CropsEncyclopedia from "./pages/CropsEncyclopedia";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/yield-prediction" element={<YieldPrediction />} />
            <Route path="/crop-recommendation" element={<CropRecommendation />} />
            <Route path="/climate-alerts" element={<ClimateAlerts />} />
            <Route path="/disease-detection" element={<DiseaseDetection />} />
            <Route path="/fertilizer-guide" element={<FertilizerGuide />} />
            <Route path="/soil-analysis" element={<SoilAnalysis />} />
            <Route path="/irrigation-planner" element={<IrrigationPlanner />} />
            <Route path="/rainfall-forecast" element={<RainfallForecast />} />
            <Route path="/crops-encyclopedia" element={<CropsEncyclopedia />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
