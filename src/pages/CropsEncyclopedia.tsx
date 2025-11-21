import { useState } from "react";
import { Search, Grid3x3, List, Clock, TrendingUp, MapPin, Heart, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Category = "All" | "Cereals" | "Vegetables" | "Fruits" | "Cash Crops" | "Pulses";

interface Crop {
  id: string;
  name: string;
  scientificName: string;
  category: Category;
  image: string;
  images: string[];
  duration: string;
  yield: string;
  difficulty: "Easy" | "Medium" | "Hard";
  overview: string;
  pros: string[];
  cons: string[];
  conditions: {
    temperature: string;
    rainfall: string;
    sunlight: string;
    soil: string;
    pH: string;
  };
  stages: Array<{
    stage: string;
    duration: string;
    description: string;
  }>;
  marketPrice: string;
  trend: "up" | "down";
  regions: string[];
}

const crops: Crop[] = [
  {
    id: "1",
    name: "Rice",
    scientificName: "Oryza sativa",
    category: "Cereals",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80",
      "https://images.unsplash.com/photo-1536304929831-6e0926b3f939?w=800&q=80",
      "https://images.unsplash.com/photo-1573920111312-04ec60cbaa5c?w=800&q=80"
    ],
    duration: "120-150 days",
    yield: "2.5-3 tons/ha",
    difficulty: "Medium",
    overview: "Rice is the staple food for more than half of the world's population and one of the most important cereal crops. It thrives in flooded conditions and requires careful water management throughout its growing cycle.",
    pros: [
      "High demand and stable market",
      "Multiple varieties for different conditions",
      "Good income potential",
      "Government support programs available"
    ],
    cons: [
      "Requires significant water resources",
      "Labor intensive cultivation",
      "Susceptible to pests and diseases",
      "Price fluctuations during harvest season"
    ],
    conditions: {
      temperature: "25-35°C",
      rainfall: "1000-2000mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Clay loam, silty clay",
      pH: "5.5-7.0"
    },
    stages: [
      { stage: "Land Preparation", duration: "15-20 days", description: "Plowing, leveling, and flooding the field" },
      { stage: "Nursery & Transplanting", duration: "25-30 days", description: "Raising seedlings and transplanting to main field" },
      { stage: "Vegetative Growth", duration: "40-50 days", description: "Tillering and stem elongation phase" },
      { stage: "Reproductive Phase", duration: "30-35 days", description: "Flowering and grain formation" },
      { stage: "Maturation", duration: "25-30 days", description: "Grain filling and ripening" }
    ],
    marketPrice: "₹2,200/quintal",
    trend: "up",
    regions: ["Punjab", "Haryana", "West Bengal", "Uttar Pradesh", "Andhra Pradesh"]
  },
  {
    id: "2",
    name: "Wheat",
    scientificName: "Triticum aestivum",
    category: "Cereals",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80",
      "https://images.unsplash.com/photo-1595855759920-86db1f1e4e24?w=800&q=80",
      "https://images.unsplash.com/photo-1558246830-e787954277eb?w=800&q=80"
    ],
    duration: "110-130 days",
    yield: "3-4 tons/ha",
    difficulty: "Easy",
    overview: "Wheat is a major cereal crop and the second most important staple food in India. It's primarily grown in the Rabi season and requires cool temperatures during growth and warm conditions during maturation.",
    pros: [
      "Well-established market infrastructure",
      "Lower water requirement than rice",
      "Multiple varieties available",
      "Minimum Support Price (MSP) guaranteed"
    ],
    cons: [
      "Sensitive to temperature fluctuations",
      "Storage requires dry conditions",
      "Vulnerable to rust diseases",
      "Declining soil fertility in traditional areas"
    ],
    conditions: {
      temperature: "10-25°C",
      rainfall: "500-1000mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Loamy, well-drained",
      pH: "6.0-7.5"
    },
    stages: [
      { stage: "Sowing", duration: "1 day", description: "Seed placement at optimal depth and spacing" },
      { stage: "Germination & Establishment", duration: "20-25 days", description: "Seedling emergence and root development" },
      { stage: "Tillering", duration: "30-40 days", description: "Formation of additional shoots" },
      { stage: "Stem Extension & Flowering", duration: "30-35 days", description: "Rapid growth and ear formation" },
      { stage: "Grain Filling & Ripening", duration: "30-35 days", description: "Grain development and maturation" }
    ],
    marketPrice: "₹2,125/quintal",
    trend: "up",
    regions: ["Punjab", "Haryana", "Uttar Pradesh", "Madhya Pradesh", "Rajasthan"]
  },
  {
    id: "3",
    name: "Cotton",
    scientificName: "Gossypium spp.",
    category: "Cash Crops",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",
      "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=800&q=80",
      "https://images.unsplash.com/photo-1615485290992-0d8c2b6d0d78?w=800&q=80"
    ],
    duration: "150-180 days",
    yield: "1.5-2 tons/ha",
    difficulty: "Medium",
    overview: "Cotton is India's most important cash crop and the country is one of the world's largest producers. It requires warm weather, adequate moisture during growth, and dry conditions during harvesting.",
    pros: [
      "High commercial value",
      "By-products (cottonseed) add income",
      "Strong textile industry demand",
      "Bt cotton varieties reduce pest issues"
    ],
    cons: [
      "Heavy pesticide requirements",
      "Water intensive crop",
      "Price volatility",
      "Pink bollworm resistance to Bt cotton"
    ],
    conditions: {
      temperature: "21-30°C",
      rainfall: "500-1000mm",
      sunlight: "Full sun (8+ hours)",
      soil: "Deep black cotton soil",
      pH: "5.5-8.0"
    },
    stages: [
      { stage: "Sowing", duration: "1 day", description: "Seed placement with proper spacing" },
      { stage: "Germination & Seedling", duration: "20-25 days", description: "Emergence and early growth" },
      { stage: "Square Formation", duration: "35-40 days", description: "Development of flower buds" },
      { stage: "Flowering & Boll Formation", duration: "50-60 days", description: "Flowering and fruit development" },
      { stage: "Boll Opening & Picking", duration: "45-55 days", description: "Cotton fiber maturation and harvesting" }
    ],
    marketPrice: "₹6,500/quintal",
    trend: "down",
    regions: ["Gujarat", "Maharashtra", "Telangana", "Andhra Pradesh", "Haryana"]
  },
  {
    id: "4",
    name: "Sugarcane",
    scientificName: "Saccharum officinarum",
    category: "Cash Crops",
    image: "https://images.unsplash.com/photo-1583328022555-5197162e9a03?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1583328022555-5197162e9a03?w=800&q=80",
      "https://images.unsplash.com/photo-1582553263951-bea6c34f666f?w=800&q=80",
      "https://images.unsplash.com/photo-1519411348674-ef819b2d9d96?w=800&q=80"
    ],
    duration: "10-12 months",
    yield: "60-80 tons/ha",
    difficulty: "Hard",
    overview: "Sugarcane is a major cash crop and the primary source of sugar in India. It's a long-duration crop requiring substantial water and nutrient inputs throughout its growing period.",
    pros: [
      "High biomass and yield potential",
      "Guaranteed purchase by sugar mills",
      "Ratoon crops reduce cultivation costs",
      "Multiple by-products (bagasse, molasses)"
    ],
    cons: [
      "Extremely water intensive",
      "Long crop duration",
      "Delayed payments from mills",
      "Heavy nutrient requirement"
    ],
    conditions: {
      temperature: "20-35°C",
      rainfall: "1500-2500mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Deep, well-drained loamy",
      pH: "6.0-7.5"
    },
    stages: [
      { stage: "Planting", duration: "1 day", description: "Sett planting in furrows" },
      { stage: "Germination & Tillering", duration: "60-90 days", description: "Shoot emergence and tiller development" },
      { stage: "Grand Growth Phase", duration: "120-150 days", description: "Rapid vegetative growth" },
      { stage: "Maturation", duration: "90-120 days", description: "Sugar accumulation in stems" },
      { stage: "Harvesting", duration: "15-20 days", description: "Cutting mature canes" }
    ],
    marketPrice: "₹3,100/ton",
    trend: "up",
    regions: ["Uttar Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Gujarat"]
  },
  {
    id: "5",
    name: "Maize (Corn)",
    scientificName: "Zea mays",
    category: "Cereals",
    image: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800&q=80",
      "https://images.unsplash.com/photo-1551431009-a802eeec77b1?w=800&q=80",
      "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=800&q=80"
    ],
    duration: "80-110 days",
    yield: "2.5-3.5 tons/ha",
    difficulty: "Easy",
    overview: "Maize is a versatile cereal crop used for human consumption, animal feed, and industrial purposes. It's grown in both Kharif and Rabi seasons with good adaptability to various agro-climatic conditions.",
    pros: [
      "Short duration crop",
      "Multiple uses and markets",
      "Fits well in crop rotation",
      "Less water requirement than rice"
    ],
    cons: [
      "Susceptible to fall armyworm",
      "Storage pest issues",
      "Price fluctuations",
      "Lower MSP compared to rice/wheat"
    ],
    conditions: {
      temperature: "18-32°C",
      rainfall: "500-800mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Well-drained loamy",
      pH: "5.5-7.5"
    },
    stages: [
      { stage: "Sowing & Germination", duration: "10-12 days", description: "Seed placement and emergence" },
      { stage: "Vegetative Growth", duration: "30-40 days", description: "Leaf and stem development" },
      { stage: "Tasseling & Silking", duration: "10-15 days", description: "Flowering and pollination" },
      { stage: "Grain Filling", duration: "25-30 days", description: "Kernel development" },
      { stage: "Maturation", duration: "15-20 days", description: "Grain hardening and drying" }
    ],
    marketPrice: "₹1,870/quintal",
    trend: "up",
    regions: ["Karnataka", "Madhya Pradesh", "Bihar", "Andhra Pradesh", "Rajasthan"]
  },
  {
    id: "6",
    name: "Tomato",
    scientificName: "Solanum lycopersicum",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=800&q=80",
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&q=80",
      "https://images.unsplash.com/photo-1561136594-7f68413baa99?w=800&q=80"
    ],
    duration: "60-90 days",
    yield: "20-30 tons/ha",
    difficulty: "Medium",
    overview: "Tomato is one of the most important vegetable crops globally, rich in vitamins and antioxidants. It can be grown year-round with proper variety selection and is suitable for both fresh market and processing.",
    pros: [
      "High value crop with good returns",
      "Short duration",
      "Multiple harvests possible",
      "Growing demand in processing industry"
    ],
    cons: [
      "Highly perishable",
      "Price crashes during peak season",
      "Susceptible to diseases",
      "Requires regular care and inputs"
    ],
    conditions: {
      temperature: "20-30°C",
      rainfall: "500-750mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Well-drained sandy loam",
      pH: "6.0-7.0"
    },
    stages: [
      { stage: "Nursery", duration: "25-30 days", description: "Seedling raising in protected conditions" },
      { stage: "Transplanting & Establishment", duration: "10-15 days", description: "Field transplanting and root establishment" },
      { stage: "Vegetative Growth", duration: "20-25 days", description: "Plant growth and branching" },
      { stage: "Flowering & Fruit Set", duration: "15-20 days", description: "Flower production and pollination" },
      { stage: "Harvesting", duration: "30-40 days", description: "Multiple pickings of ripe fruits" }
    ],
    marketPrice: "₹1,800-5,000/quintal",
    trend: "up",
    regions: ["Karnataka", "Andhra Pradesh", "Maharashtra", "Madhya Pradesh", "Gujarat"]
  },
  {
    id: "7",
    name: "Potato",
    scientificName: "Solanum tuberosum",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80",
      "https://images.unsplash.com/photo-1552847452-356f37f5a3c0?w=800&q=80",
      "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=800&q=80"
    ],
    duration: "90-120 days",
    yield: "20-25 tons/ha",
    difficulty: "Medium",
    overview: "Potato is the fourth most important food crop after rice, wheat, and maize. It's a cool-season crop primarily grown in the Rabi season and is an excellent source of carbohydrates and vitamins.",
    pros: [
      "High productivity per unit area",
      "Growing demand for processing",
      "Good storage life",
      "Multiple varieties for different uses"
    ],
    cons: [
      "Cold storage requirement",
      "Susceptible to late blight",
      "Price volatility",
      "High input costs"
    ],
    conditions: {
      temperature: "15-25°C",
      rainfall: "500-700mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Well-drained sandy loam",
      pH: "5.5-6.5"
    },
    stages: [
      { stage: "Planting", duration: "1 day", description: "Seed tuber planting" },
      { stage: "Emergence & Early Growth", duration: "20-25 days", description: "Shoot emergence and plant establishment" },
      { stage: "Vegetative Growth", duration: "30-40 days", description: "Rapid foliage development" },
      { stage: "Tuber Initiation & Bulking", duration: "30-40 days", description: "Underground tuber formation and growth" },
      { stage: "Maturation", duration: "15-20 days", description: "Tuber maturation and skin setting" }
    ],
    marketPrice: "₹1,200-2,500/quintal",
    trend: "down",
    regions: ["Uttar Pradesh", "West Bengal", "Bihar", "Punjab", "Gujarat"]
  },
  {
    id: "8",
    name: "Onion",
    scientificName: "Allium cepa",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800&q=80",
      "https://images.unsplash.com/photo-1580201092675-a0a6a6cafbb1?w=800&q=80",
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=800&q=80"
    ],
    duration: "120-150 days",
    yield: "15-20 tons/ha",
    difficulty: "Medium",
    overview: "Onion is an essential vegetable in Indian cuisine and has significant commercial importance. It can be grown in all three seasons (Kharif, late Kharif, and Rabi) with appropriate variety selection.",
    pros: [
      "Year-round cultivation possible",
      "Export potential",
      "Good market demand",
      "Multiple varieties for different seasons"
    ],
    cons: [
      "Extreme price fluctuations",
      "Long crop duration",
      "Storage losses",
      "Labor intensive harvesting and curing"
    ],
    conditions: {
      temperature: "15-30°C",
      rainfall: "500-750mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Well-drained loamy",
      pH: "6.0-7.0"
    },
    stages: [
      { stage: "Nursery/Sowing", duration: "35-45 days", description: "Seedling raising or direct seeding" },
      { stage: "Transplanting & Establishment", duration: "15-20 days", description: "Field planting and root development" },
      { stage: "Vegetative Growth", duration: "40-50 days", description: "Leaf production phase" },
      { stage: "Bulb Formation", duration: "30-40 days", description: "Bulb initiation and development" },
      { stage: "Maturation & Curing", duration: "15-20 days", description: "Bulb maturation and field curing" }
    ],
    marketPrice: "₹2,000-8,000/quintal",
    trend: "up",
    regions: ["Maharashtra", "Madhya Pradesh", "Karnataka", "Gujarat", "Bihar"]
  },
  {
    id: "9",
    name: "Chilli",
    scientificName: "Capsicum annuum",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1583454122674-c750433bcfb5?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1583454122674-c750433bcfb5?w=800&q=80",
      "https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?w=800&q=80",
      "https://images.unsplash.com/photo-1509440127841-2e10e1d6c2a4?w=800&q=80"
    ],
    duration: "150-180 days",
    yield: "1.5-2 tons/ha (dry)",
    difficulty: "Medium",
    overview: "Chilli is an important spice crop cultivated extensively in India, which is the largest producer, consumer, and exporter of chilli in the world. It's used both as a vegetable (green) and spice (dried red).",
    pros: [
      "High economic value",
      "Export opportunities",
      "Multiple harvests",
      "Growing demand in food industry"
    ],
    cons: [
      "Long duration crop",
      "Labor intensive harvesting",
      "Susceptible to thrips and diseases",
      "Price volatility"
    ],
    conditions: {
      temperature: "20-30°C",
      rainfall: "600-1000mm",
      sunlight: "Full sun (6-8 hours)",
      soil: "Well-drained loamy",
      pH: "6.0-7.0"
    },
    stages: [
      { stage: "Nursery", duration: "35-40 days", description: "Seedling raising in nursery beds" },
      { stage: "Transplanting & Establishment", duration: "15-20 days", description: "Field planting and adaptation" },
      { stage: "Vegetative Growth", duration: "35-45 days", description: "Plant growth and branching" },
      { stage: "Flowering & Fruit Setting", duration: "30-40 days", description: "Flower and fruit development" },
      { stage: "Harvesting", duration: "60-80 days", description: "Multiple pickings of mature fruits" }
    ],
    marketPrice: "₹8,000-18,000/quintal",
    trend: "up",
    regions: ["Andhra Pradesh", "Telangana", "Karnataka", "Maharashtra", "Madhya Pradesh"]
  }
];

const categoryColors: Record<Category, { badge: string; card: string }> = {
  "All": { badge: "bg-gradient-to-r from-gray-500 to-gray-600", card: "from-gray-500/20" },
  "Cereals": { badge: "bg-gradient-to-r from-amber-400 to-yellow-500", card: "from-amber-500/20" },
  "Vegetables": { badge: "bg-gradient-to-r from-green-400 to-emerald-500", card: "from-green-500/20" },
  "Fruits": { badge: "bg-gradient-to-r from-red-400 to-orange-500", card: "from-red-500/20" },
  "Cash Crops": { badge: "bg-gradient-to-r from-blue-400 to-purple-500", card: "from-blue-500/20" },
  "Pulses": { badge: "bg-gradient-to-r from-brown-400 to-green-600", card: "from-amber-700/20" }
};

const CropsEncyclopedia = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [savedCrops, setSavedCrops] = useState<Set<string>>(new Set());

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         crop.scientificName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || crop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSaveCrop = (cropId: string) => {
    setSavedCrops(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cropId)) {
        newSet.delete(cropId);
      } else {
        newSet.add(cropId);
      }
      return newSet;
    });
  };

  const categories: Category[] = ["All", "Cereals", "Vegetables", "Fruits", "Cash Crops", "Pulses"];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Crops Encyclopedia</h1>
          <p className="text-muted-foreground mt-2">Explore comprehensive information about major agricultural crops</p>
        </div>

        {/* Search and Filters */}
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-6 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search crops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedCategory === category ? categoryColors[category].badge : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Crops Grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCrops.map((crop, index) => (
              <div
                key={crop.id}
                className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => {
                  setSelectedCrop(crop);
                  setCurrentImageIndex(0);
                }}
              >
                {/* Background Image */}
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Category Badge */}
                  <Badge
                    className={`absolute top-4 right-4 ${categoryColors[crop.category].badge} text-white border-none shadow-lg z-10`}
                  >
                    {crop.category}
                  </Badge>

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 space-y-3">
                    {/* Glassmorphism Card */}
                    <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl p-4 space-y-2">
                      <h3 className="text-2xl font-bold text-white">{crop.name}</h3>
                      <p className="text-white/80 text-sm italic opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {crop.scientificName}
                      </p>
                    </div>

                    {/* Info Bar - Appears on Hover */}
                    <div className="flex items-center gap-4 text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{crop.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{crop.yield}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCrops.map((crop) => (
              <Card
                key={crop.id}
                className="cursor-pointer hover:shadow-lg transition-all hover:border-primary/50"
                onClick={() => {
                  setSelectedCrop(crop);
                  setCurrentImageIndex(0);
                }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">{crop.name}</h3>
                          <p className="text-muted-foreground italic">{crop.scientificName}</p>
                        </div>
                        <Badge className={categoryColors[crop.category].badge}>
                          {crop.category}
                        </Badge>
                      </div>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {crop.duration}
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          {crop.yield}
                        </div>
                        <Badge variant="outline">{crop.difficulty}</Badge>
                      </div>
                      <p className="text-muted-foreground line-clamp-2">{crop.overview}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Crop Detail Modal */}
      <Dialog open={!!selectedCrop} onOpenChange={() => setSelectedCrop(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0">
          {selectedCrop && (
            <div className="space-y-0">
              {/* Hero Section */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={selectedCrop.images[currentImageIndex]}
                  alt={selectedCrop.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Image Navigation */}
                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                  {selectedCrop.images.map((_, idx) => (
                    <button
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentImageIndex ? "bg-white w-8" : "bg-white/50"
                      }`}
                      onClick={() => setCurrentImageIndex(idx)}
                    />
                  ))}
                </div>

                {/* Navigation Arrows */}
                {selectedCrop.images.length > 1 && (
                  <>
                    <button
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex((prev) => (prev - 1 + selectedCrop.images.length) % selectedCrop.images.length);
                      }}
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex((prev) => (prev + 1) % selectedCrop.images.length);
                      }}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Floating Info Card */}
                <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h2 className="text-4xl font-bold text-white">{selectedCrop.name}</h2>
                      <p className="text-white/80 text-lg italic">{selectedCrop.scientificName}</p>
                      <div className="flex gap-3 mt-3">
                        <Badge className="bg-white/20 text-white border-white/30">
                          <Clock className="w-3 h-3 mr-1" />
                          {selectedCrop.duration}
                        </Badge>
                        <Badge className="bg-white/20 text-white border-white/30">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {selectedCrop.yield}
                        </Badge>
                        <Badge className="bg-white/20 text-white border-white/30">
                          ⭐ {selectedCrop.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className={`rounded-full ${
                        savedCrops.has(selectedCrop.id)
                          ? "bg-red-500 hover:bg-red-600 text-white"
                          : "bg-white/20 hover:bg-white/30 text-white"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveCrop(selectedCrop.id);
                      }}
                    >
                      <Heart className={`w-5 h-5 ${savedCrops.has(selectedCrop.id) ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-6">
                {/* Overview */}
                <Card className={`border-l-4 bg-gradient-to-r ${categoryColors[selectedCrop.category].card} to-transparent`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      📖 Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{selectedCrop.overview}</p>
                  </CardContent>
                </Card>

                {/* Pros & Cons */}
                <Card>
                  <CardHeader>
                    <CardTitle>⚖️ Advantages & Challenges</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-success flex items-center gap-2 mb-3">
                          ✅ Advantages
                        </h4>
                        {selectedCrop.pros.map((pro, idx) => (
                          <div key={idx} className="bg-success/10 border border-success/20 rounded-lg p-3 text-sm">
                            {pro}
                          </div>
                        ))}
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-destructive flex items-center gap-2 mb-3">
                          ❌ Challenges
                        </h4>
                        {selectedCrop.cons.map((con, idx) => (
                          <div key={idx} className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm">
                            {con}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Growing Conditions */}
                <Card>
                  <CardHeader>
                    <CardTitle>🌡️ Optimal Growing Conditions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { label: "Temperature", value: selectedCrop.conditions.temperature, icon: "🌡️", color: "from-orange-500 to-red-500" },
                        { label: "Rainfall", value: selectedCrop.conditions.rainfall, icon: "💧", color: "from-blue-500 to-cyan-500" },
                        { label: "Sunlight", value: selectedCrop.conditions.sunlight, icon: "☀️", color: "from-yellow-500 to-amber-500" },
                        { label: "Soil Type", value: selectedCrop.conditions.soil, icon: "🏔️", color: "from-amber-700 to-brown-600" },
                        { label: "pH Range", value: selectedCrop.conditions.pH, icon: "⚗️", color: "from-purple-500 to-pink-500" }
                      ].map((condition) => (
                        <div
                          key={condition.label}
                          className={`bg-gradient-to-br ${condition.color} p-4 rounded-xl text-white space-y-2 hover:scale-105 transition-transform`}
                        >
                          <div className="text-3xl">{condition.icon}</div>
                          <div className="font-semibold text-sm">{condition.label}</div>
                          <div className="text-lg font-bold">{condition.value}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Cultivation Stages */}
                <Card>
                  <CardHeader>
                    <CardTitle>🌱 Cultivation Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative space-y-4 pl-8">
                      <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-primary/30" />
                      {selectedCrop.stages.map((stage, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-8 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                            {idx + 1}
                          </div>
                          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-foreground">{stage.stage}</h4>
                              <Badge variant="outline">{stage.duration}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{stage.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>📊 Market & Production Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                          <span className="font-semibold">Market Price</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-primary">{selectedCrop.marketPrice}</span>
                            {selectedCrop.trend === "up" ? (
                              <TrendingUp className="w-5 h-5 text-success" />
                            ) : (
                              <TrendingUp className="w-5 h-5 text-destructive rotate-180" />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="p-4 bg-muted rounded-lg">
                          <div className="flex items-center gap-2 mb-3">
                            <MapPin className="w-5 h-5 text-primary" />
                            <span className="font-semibold">Major Producing States</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {selectedCrop.regions.map((region) => (
                              <Badge key={region} variant="secondary">{region}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CropsEncyclopedia;