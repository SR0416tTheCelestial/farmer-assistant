"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Calendar, 
  Camera, 
  Droplets, 
  Leaf, 
  TrendingUp, 
  Volume2,
  Sun,
  CloudRain,
  Wind,
  Shield
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// Types
type Crop = {
  id: string;
  name: string;
  currentPrice: number;
  priceHistory: { date: string; price: number }[];
};

type PestDisease = {
  id: string;
  name: string;
  description: string;
  remedy: string;
  isOrganic: boolean;
};

type SoilType = "clay" | "sandy" | "loamy" | "silty";
type GrowthStage = "seedling" | "vegetative" | "flowering" | "fruiting";

type IrrigationRecommendation = {
  timing: string;
  waterAmount: number;
  nextIrrigation: string;
};

type Language = "en" | "hi" | "mr" | "ta";

// Mock data
const crops: Crop[] = [
  {
    id: "wheat",
    name: "Wheat",
    currentPrice: 22.5,
    priceHistory: [
      { date: "Mon", price: 20 },
      { date: "Tue", price: 21 },
      { date: "Wed", price: 22 },
      { date: "Thu", price: 21.5 },
      { date: "Fri", price: 22.5 },
      { date: "Sat", price: 23 },
      { date: "Sun", price: 22.5 },
    ],
  },
  {
    id: "rice",
    name: "Rice",
    currentPrice: 28.3,
    priceHistory: [
      { date: "Mon", price: 27 },
      { date: "Tue", price: 27.5 },
      { date: "Wed", price: 28 },
      { date: "Thu", price: 28.5 },
      { date: "Fri", price: 28.3 },
      { date: "Sat", price: 28.7 },
      { date: "Sun", price: 28.3 },
    ],
  },
  {
    id: "corn",
    name: "Corn",
    currentPrice: 19.8,
    priceHistory: [
      { date: "Mon", price: 19 },
      { date: "Tue", price: 19.5 },
      { date: "Wed", price: 20 },
      { date: "Thu", price: 19.8 },
      { date: "Fri", price: 19.5 },
      { date: "Sat", price: 19.7 },
      { date: "Sun", price: 19.8 },
    ],
  },
];

const pestsDiseases: PestDisease[] = [
  {
    id: "aphids",
    name: "Aphids",
    description: "Small sap-sucking insects that cluster on leaves",
    remedy: "Use neem oil spray or introduce ladybugs",
    isOrganic: true,
  },
  {
    id: "rust",
    name: "Rust Fungus",
    description: "Orange/brown spots on leaves caused by fungal infection",
    remedy: "Apply copper-based fungicide or remove affected leaves",
    isOrganic: false,
  },
  {
    id: "borers",
    name: "Stem Borers",
    description: "Larvae that tunnel into plant stems",
    remedy: "Use Bacillus thuringiensis (Bt) spray",
    isOrganic: true,
  },
];

const translations = {
  en: {
    appTitle: "Farmer Assistant",
    cropPrices: "Crop Prices",
    pestDetection: "Pest & Disease Detection",
    irrigation: "Irrigation Scheduler",
    uploadPhoto: "Upload Photo",
    detect: "Detect Issues",
    soilType: "Soil Type",
    crop: "Crop",
    growthStage: "Growth Stage",
    clay: "Clay",
    sandy: "Sandy",
    loamy: "Loamy",
    silty: "Silty",
    seedling: "Seedling",
    vegetative: "Vegetative",
    flowering: "Flowering",
    fruiting: "Fruiting",
    recommendation: "Recommendation",
    timing: "Best Timing",
    waterAmount: "Water Amount",
    nextIrrigation: "Next Irrigation",
    voiceAssistant: "Voice Assistant",
    listen: "Listen",
    speak: "Speak",
    currentPrice: "Current Price",
    priceTrend: "7-Day Price Trend",
    detectedIssues: "Detected Issues",
    remedies: "Remedies",
    organic: "Organic",
    chemical: "Chemical",
    offlineMode: "Offline Mode",
    language: "Language",
    english: "English",
    hindi: "Hindi",
    marathi: "Marathi",
    tamil: "Tamil",
    calculate: "Calculate",
  },
  hi: {
    appTitle: "किसान सहायक",
    cropPrices: "फसल कीमतें",
    pestDetection: "कीट और रोग जांच",
    irrigation: "सिंचाई निर्धारक",
    uploadPhoto: "फोटो अपलोड करें",
    detect: "समस्या का पता लगाएं",
    soilType: "मिट्टी का प्रकार",
    crop: "फसल",
    growthStage: "विकास अवस्था",
    clay: "चिकनी मिट्टी",
    sandy: "रेतीली मिट्टी",
    loamy: "दोमट मिट्टी",
    silty: "गादली मिट्टी",
    seedling: "अंकुरण",
    vegetative: "वनस्पति",
    flowering: "फूलने की अवस्था",
    fruiting: "फलने की अवस्था",
    recommendation: "अनुशंसा",
    timing: "सर्वोत्तम समय",
    waterAmount: "पानी की मात्रा",
    nextIrrigation: "अगली सिंचाई",
    voiceAssistant: "आवाज सहायक",
    listen: "सुनें",
    speak: "बोलें",
    currentPrice: "वर्तमान कीमत",
    priceTrend: "7-दिन की कीमत प्रवृत्ति",
    detectedIssues: "पाई गई समस्याएं",
    remedies: "उपचार",
    organic: "जैविक",
    chemical: "रासायनिक",
    offlineMode: "ऑफ़लाइन मोड",
    language: "भाषा",
    english: "अंग्रेज़ी",
    hindi: "हिंदी",
    marathi: "मराठी",
    tamil: "तमिल",
    calculate: "गणना करें",
  },
  mr: {
    appTitle: "शेतकरी सहाय्यक",
    cropPrices: "पीकाची किंमती",
    pestDetection: "कीट आणि रोग ओळख",
    irrigation: "सिंचन वेळावेळी",
    uploadPhoto: "फोटो अपलोड करा",
    detect: "समस्या शोधा",
    soilType: "मातीचा प्रकार",
    crop: "पीक",
    growthStage: "वाढीचा टप्पा",
    clay: "माती",
    sandy: "वाळूनमळ",
    loamy: "दोमट",
    silty: "गादळ",
    seedling: "अंकुरण",
    vegetative: "वनस्पती",
    flowering: "फुलणारा टप्पा",
    fruiting: "फळणारा टप्पा",
    recommendation: "शिफारस",
    timing: "सर्वोत्तम वेळ",
    waterAmount: "पाण्याचे प्रमाण",
    nextIrrigation: "पुढील सिंचन",
    voiceAssistant: "आवाज सहाय्यक",
    listen: "ऐका",
    speak: "बोला",
    currentPrice: "सध्याची किंमत",
    priceTrend: "७-दिवसीय किंमतीचा ट्रेंड",
    detectedIssues: "आढळलेल्या समस्या",
    remedies: "उपचार",
    organic: "जैविक",
    chemical: "रासायनिक",
    offlineMode: "ऑफलाइन मोड",
    language: "भाषा",
    english: "इंग्रजी",
    hindi: "हिंदी",
    marathi: "मराठी",
    tamil: "तमिळ",
    calculate: "गणना करा",
  },
  ta: {
    appTitle: "விவசாயி உதவியாளர்",
    cropPrices: "பயிர் விலைகள்",
    pestDetection: "பூச்சி மற்றும் நோய் கண்டறிதல்",
    irrigation: "நீர்ப்பாசன திட்டம்",
    uploadPhoto: "புகைப்படம் பதிவேற்று",
    detect: "சிக்கல்களை கண்டறி",
    soilType: "மண் வகை",
    crop: "பயிர்",
    growthStage: "வளர்ச்சி நிலை",
    clay: "களிமண்",
    sandy: "மணல்",
    loamy: "கலப்பு மண்",
    silty: "அரிசிமண்",
    seedling: "முளைப்பு",
    vegetative: "செடி வளர்ச்சி",
    flowering: "மலர்தல்",
    fruiting: "பழம் காய்தல்",
    recommendation: "பரிந்துரை",
    timing: "சிறந்த நேரம்",
    waterAmount: "நீர் அளவு",
    nextIrrigation: "அடுத்த நீர்ப்பாசனம்",
    voiceAssistant: "குரல் உதவியாளர்",
    listen: "கேளுங்கள்",
    speak: "பேசுங்கள்",
    currentPrice: "தற்போதைய விலை",
    priceTrend: "7-நாள் விலை போக்கு",
    detectedIssues: "கண்டறியப்பட்ட சிக்கல்கள்",
    remedies: "மருந்துகள்",
    organic: "உயிர்வளம்",
    chemical: "வேதியியல்",
    offlineMode: "ஆஃப்லைன் முறை",
    language: "மொழி",
    english: "ஆங்கிலம்",
    hindi: "ஹிந்தி",
    marathi: "மராத்தி",
    tamil: "தமிழ்",
    calculate: "கணக்கிடு",
  },
};

export default function FarmerAssistant() {
  // State management
  const [selectedCrop, setSelectedCrop] = useState<Crop>(crops[0]);
  const [photo, setPhoto] = useState<string | null>(null);
  const [detectedIssues, setDetectedIssues] = useState<PestDisease[]>([]);
  const [soilType, setSoilType] = useState<SoilType>("loamy");
  const [growthStage, setGrowthStage] = useState<GrowthStage>("vegetative");
  const [recommendation, setRecommendation] = useState<IrrigationRecommendation | null>(null);
  const [language, setLanguage] = useState<Language>("en");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<any>(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
      
      // Check for speech recognition support
      const SpeechRecognition = (window as any).SpeechRecognition || 
                               (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.lang = language === "en" ? "en-US" : "hi-IN";
        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          console.log("Voice input:", transcript);
          // In a real app, this would process the command
        };
        recognitionRef.current.onend = () => setIsListening(false);
      }
      
      // Initialize speech synthesis
      synthRef.current = window.speechSynthesis;
    }
    
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [language]);

  // Handle photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPhoto(event.target.result as string);
          // Simulate detection after upload
          setTimeout(() => {
            setDetectedIssues([
              pestsDiseases[Math.floor(Math.random() * pestsDiseases.length)]
            ]);
          }, 1500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger file input
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Calculate irrigation recommendation
  const calculateIrrigation = () => {
    // Simple algorithm based on soil type and growth stage
    let waterAmount = 0;
    let timing = "";
    
    switch (soilType) {
      case "clay":
        waterAmount = growthStage === "seedling" ? 20 : 
                     growthStage === "vegetative" ? 30 : 
                     growthStage === "flowering" ? 25 : 20;
        timing = "Early morning";
        break;
      case "sandy":
        waterAmount = growthStage === "seedling" ? 15 : 
                     growthStage === "vegetative" ? 25 : 
                     growthStage === "flowering" ? 20 : 15;
        timing = "Evening";
        break;
      case "loamy":
        waterAmount = growthStage === "seedling" ? 18 : 
                     growthStage === "vegetative" ? 28 : 
                     growthStage === "flowering" ? 22 : 18;
        timing = "Early morning";
        break;
      case "silty":
        waterAmount = growthStage === "seedling" ? 22 : 
                     growthStage === "vegetative" ? 32 : 
                     growthStage === "flowering" ? 27 : 22;
        timing = "Morning";
        break;
    }
    
    setRecommendation({
      timing,
      waterAmount,
      nextIrrigation: "2 days"
    });
  };

  // Handle voice input
  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Handle voice output
  const speakText = (text: string) => {
    if (synthRef.current) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "en" ? "en-US" : 
                      language === "hi" ? "hi-IN" : 
                      language === "mr" ? "mr-IN" : "ta-IN";
      synthRef.current.speak(utterance);
      setIsSpeaking(true);
      
      utterance.onend = () => setIsSpeaking(false);
    }
  };

  // Get translated text
  const t = (key: keyof typeof translations.en) => {
    return translations[language][key] || translations.en[key];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Leaf className="h-10 w-10 text-green-600" />
            <h1 className="text-2xl md:text-3xl font-bold text-green-800">
              {t("appTitle")}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border">
              <div className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`}></div>
              <span className="text-sm">{t("offlineMode")}: {isOnline ? "Online" : "Offline"}</span>
            </div>
            
            <Select value={language} onValueChange={(value: string) => setLanguage(value as Language)}>
              <SelectTrigger>
                <SelectValue>{t("language")}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">{t("english")}</SelectItem>
                <SelectItem value="hi">{t("hindi")}</SelectItem>
                <SelectItem value="mr">{t("marathi")}</SelectItem>
                <SelectItem value="ta">{t("tamil")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Crop Prices */}
          <div className="lg:col-span-2 space-y-6">
            {/* Crop Prices Card */}
            <Card className="bg-white shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <TrendingUp className="h-5 w-5" />
                  {t("cropPrices")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 mb-6">
                  {crops.map((crop) => (
                    <Button
                      key={crop.id}
                      variant={selectedCrop.id === crop.id ? "default" : "outline"}
                      onClick={() => setSelectedCrop(crop)}
                      className={selectedCrop.id === crop.id ? "bg-green-600 hover:bg-green-700" : ""}
                    >
                      {crop.name}
                    </Button>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">{t("currentPrice")}</h3>
                    <p className="text-3xl font-bold text-green-700">
                      ₹{selectedCrop.currentPrice.toFixed(2)}/kg
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-green-800 mb-2">{t("priceTrend")}</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart width={300} height={200} data={selectedCrop.priceHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          {/* @ts-expect-error: XAxis/YAxis from recharts may have type issues in some setups */}
                          <XAxis dataKey="date" />
                          {/* @ts-expect-error: XAxis/YAxis from recharts may have type issues in some setups */}
                          <YAxis />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="price"
                            stroke="#16a34a"
                            strokeWidth={2}
                            activeDot={{ r: 8 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Pest & Disease Detection Card */}
            <Card className="bg-white shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-amber-700">
                  <Shield className="h-5 w-5" />
                  {t("pestDetection")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div 
                      className="border-2 border-dashed border-amber-300 rounded-xl h-64 flex flex-col items-center justify-center bg-amber-50 cursor-pointer hover:bg-amber-100 transition-colors"
                      onClick={triggerFileInput}
                    >
                      {photo ? (
                        <img 
                          src={photo} 
                          alt="Uploaded crop" 
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <>
                          <Camera className="h-12 w-12 text-amber-500 mb-2" />
                          <p className="text-amber-700 font-medium">{t("uploadPhoto")}</p>
                        </>
                      )}
                      <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                      />
                    </div>
                    <Button 
                      className="w-full mt-4 bg-amber-600 hover:bg-amber-700"
                      onClick={triggerFileInput}
                    >
                      {t("uploadPhoto")}
                    </Button>
                  </div>
                  
                  <div className="flex-1">
                    {detectedIssues.length > 0 ? (
                      <div className="space-y-4">
                        <h3 className="font-semibold text-amber-800">{t("detectedIssues")}</h3>
                        {detectedIssues.map((issue) => (
                          <div key={issue.id} className="border border-amber-200 rounded-lg p-4">
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-amber-700">{issue.name}</h4>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                issue.isOrganic 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {issue.isOrganic ? t("organic") : t("chemical")}
                              </span>
                            </div>
                            <p className="text-sm text-amber-600 mt-2">{issue.description}</p>
                            <div className="mt-3">
                              <h5 className="font-medium text-amber-800">{t("remedies")}:</h5>
                              <p className="text-sm text-amber-700">{issue.remedy}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-amber-600">
                        <Leaf className="h-16 w-16 mb-4" />
                        <p className="text-center">
                          {photo 
                            ? "Analyzing your crop image..." 
                            : "Upload a photo to detect pests or diseases"}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Right Column - Irrigation & Voice Assistant */}
          <div className="space-y-6">
            {/* Irrigation Scheduler Card */}
            <Card className="bg-white shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Droplets className="h-5 w-5" />
                  {t("irrigation")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="soil-type" className="text-blue-800">{t("soilType")}</Label>
                    <Select value={soilType} onValueChange={(value: string) => setSoilType(value as SoilType)}>
                      <SelectTrigger>
                        <SelectValue>{t("soilType")}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clay">{t("clay")}</SelectItem>
                        <SelectItem value="sandy">{t("sandy")}</SelectItem>
                        <SelectItem value="loamy">{t("loamy")}</SelectItem>
                        <SelectItem value="silty">{t("silty")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="growth-stage" className="text-blue-800">{t("growthStage")}</Label>
                    <Select value={growthStage} onValueChange={(value: string) => setGrowthStage(value as GrowthStage)}>
                      <SelectTrigger>
                        <SelectValue>{t("growthStage")}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="seedling">{t("seedling")}</SelectItem>
                        <SelectItem value="vegetative">{t("vegetative")}</SelectItem>
                        <SelectItem value="flowering">{t("flowering")}</SelectItem>
                        <SelectItem value="fruiting">{t("fruiting")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={calculateIrrigation}
                  >
                    {t("calculate")}
                  </Button>
                  
                  {recommendation && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h3 className="font-semibold text-blue-800 mb-3">{t("recommendation")}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-blue-700">{t("timing")}:</span>
                          <span className="font-medium">{recommendation.timing}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">{t("waterAmount")}:</span>
                          <span className="font-medium">{recommendation.waterAmount} L/hectare</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">{t("nextIrrigation")}:</span>
                          <span className="font-medium">{recommendation.nextIrrigation}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Weather Forecast</h3>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Sun className="h-5 w-5 text-yellow-500" />
                        <span>28°C</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CloudRain className="h-5 w-5 text-blue-500" />
                        <span>20% chance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wind className="h-5 w-5 text-gray-500" />
                        <span>12 km/h</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Voice Assistant Card */}
            <Card className="bg-white shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-purple-700">
                  <Volume2 className="h-5 w-5" />
                  {t("voiceAssistant")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-4">
                    <Button 
                      variant={isListening ? "destructive" : "default"}
                      className={`flex items-center gap-2 ${isListening ? "animate-pulse" : ""}`}
                      onClick={startListening}
                      disabled={isListening}
                    >
                      <Volume2 className="h-4 w-4" />
                      {t("listen")}
                    </Button>
                    
                    <Button 
                      variant={isSpeaking ? "secondary" : "default"}
                      className="flex items-center gap-2"
                      onClick={() => speakText("Your irrigation is scheduled for tomorrow morning at 6 AM")}
                    >
                      <Volume2 className="h-4 w-4" />
                      {t("speak")}
                    </Button>
                  </div>
                  
                  <div className="w-full bg-purple-50 rounded-lg p-4 min-h-[100px]">
                    <p className="text-purple-800 text-center">
                      {isListening 
                        ? "Listening... Speak now" 
                        : "Press 'Listen' to ask questions about farming"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Actions */}
            <Card className="bg-white shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-green-700">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                    <Calendar className="h-5 w-5 mb-1" />
                    <span>Schedule</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                    <Leaf className="h-5 w-5 mb-1" />
                    <span>Market</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                    <Droplets className="h-5 w-5 mb-1" />
                    <span>Weather</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                    <Camera className="h-5 w-5 mb-1" />
                    <span>Detect</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}