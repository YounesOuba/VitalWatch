import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Heart, Thermometer, MapPin, Search, Activity, Shield, Users } from "lucide-react";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/layout/HeroSection";
import Device from "@/components/layout/Device";
import { useSearch } from "@/context/SearchContext";
import { Highlight } from "@/components/ui/Highlight";

import img1 from '@/assets/logo12.png';
import img2 from '@/assets/logofaculte1.png';

const Index = () => {
  const { searchTerm } = useSearch();
  const [notification, setNotification] = useState("");
  const [healthMetrics, setHealthMetrics] = useState({
    heartRate: 72,
    temperature: 36.5,
    location: "Position actuelle"
  });

  // Fetch health data from backend API (demo endpoint)
  useEffect(() => {
    fetch("https://your-backend-api.com/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (data && (data.heartRate || data.temperature || data.location)) {
          setHealthMetrics({
            heartRate: data.heartRate,
            temperature: data.temperature,
            location: data.location
          });
        } else {
          setHealthMetrics({ heartRate: null, temperature: null, location: null });
        }
      })
      .catch((err) => {
        setHealthMetrics({ heartRate: null, temperature: null, location: null });
      });
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      alert(`Recherche effectuée pour : "${searchTerm}"`);
      setSearchTerm("");
    }
  };

  const healthCards = [
    {
      key: "heartRate",
      title: "Fréquence Cardiaque",
      icon: Heart,
      valueKey: "heartRate",
      unit: "bpm",
      description: "Dernière mesure",
      buttonLabel: "Mesurer",
      buttonIcon: Heart,
      type: "heart",
      color: "health-danger"
    },
    {
      key: "temperature",
      title: "Température",
      icon: Thermometer,
      valueKey: "temperature",
      unit: "°C",
      description: "Température corporelle",
      buttonLabel: "Mesurer",
      buttonIcon: Thermometer,
      type: "temperature",
      color: "health-warning"
    },
    {
      key: "location",
      title: "Localisation",
      icon: MapPin,
      valueKey: "location",
      unit: "",
      description: "Position GPS actuelle",
      buttonLabel: "Localiser",
      buttonIcon: MapPin,
      type: "location",
      color: "health-success"
    }
  ];

  return (
    <div className="min-h-screen w-full bg-background flex">
      <Header />
      <main className="flex-1 ml-64 bg-blue-100 container mx-auto px-4 py-8">
        <HeroSection />
        {/* Notification Bar */}
        {notification && (
          <Alert className="mb-8 animate-fade-in border-primary/20 bg-primary/5">
            <Activity className="h-4 w-4" />
            <AlertDescription className="text-foreground font-medium">
              {notification}
            </AlertDescription>
          </Alert>
        )}
        {/* Health Metrics Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {healthCards.map(card => {
            const Icon = card.icon;
            const ButtonIcon = card.buttonIcon;
            const value = healthMetrics[card.valueKey];
            return (
              <Card key={card.key} className={`shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300`}>
                <CardHeader className="pb-3">
                  <CardTitle className={`flex items-center space-x-2 text-${card.color}`}>
                    <Icon className={card.key === "heartRate" ? "h-5 w-5 animate-pulse-health" : "h-5 w-5"} />
                    <span><Highlight text={card.title} search={searchTerm} /></span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {value !== null && value !== undefined ? (
                      <>
                        {value} {card.unit && <span className="text-lg font-normal text-muted-foreground">{card.unit}</span>}
                      </>
                    ) : (
                      <span className="text-muted-foreground text-base">Veuillez connecter un appareil pour obtenir des données</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3"><Highlight text={card.description} search={searchTerm} /></p>
                  <Button 
                    disabled
                    className={`w-full bg-${card.color} hover:bg-${card.color}/90 shadow-button cursor-not-allowed opacity-60`}
                  >
                    <ButtonIcon className="h-4 w-4 mr-2" />
                    {card.buttonLabel}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Device />
        {/* Additional Info Section */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card className="shadow-card bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="text-primary"><Highlight text="Fonctionnalités Avancées" search={searchTerm} /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-success rounded-full"></div>
                <span className="text-muted-foreground"><Highlight text="Surveillance continue 24h/24" search={searchTerm} /></span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-primary rounded-full"></div>
                <span className="text-muted-foreground"><Highlight text="Alertes intelligentes personnalisées" search={searchTerm} /></span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-warning rounded-full"></div>
                <span className="text-muted-foreground"><Highlight text="Historique détaillé des données" search={searchTerm} /></span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-danger rounded-full"></div>
                <span className="text-muted-foreground"><Highlight text="Connexion avec professionnels de santé" search={searchTerm} /></span>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="text-primary"><Highlight text="Sécurité & Confidentialité" search={searchTerm} /></CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground">
                <Highlight text="Vos données de santé sont protégées par un chiffrement de bout en bout et stockées selon les normes RGPD les plus strictes." search={searchTerm} />
              </p>
              <div className="flex items-center space-x-2 text-health-success">
                <Shield className="h-4 w-4" />
                <span className="font-medium"><Highlight text="Certification médicale ISO 27001" search={searchTerm} /></span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;