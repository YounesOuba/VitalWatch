import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Heart, Thermometer, MapPin, Search, Activity, Shield, Users } from "lucide-react";

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState("");
  const [healthMetrics, setHealthMetrics] = useState({
    heartRate: 72,
    temperature: 36.5,
    location: "Position actuelle"
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      alert(`Recherche effectuée pour : "${searchTerm}"`);
      setSearchTerm("");
    }
  };

  const simulateReading = (type: 'heart' | 'temperature' | 'location') => {
    let message = "";
    let newMetrics = { ...healthMetrics };
    
    switch (type) {
      case 'heart':
        const heartRate = Math.floor(Math.random() * 40) + 60;
        newMetrics.heartRate = heartRate;
        message = `Fréquence cardiaque mesurée : ${heartRate} bpm`;
        if (heartRate > 100) message += " ⚠️ Légèrement élevée";
        else if (heartRate < 60) message += " ⚠️ Légèrement basse";
        else message += " ✅ Normal";
        break;
      case 'temperature':
        const temp = (Math.random() * 2 + 36).toFixed(1);
        newMetrics.temperature = parseFloat(temp);
        message = `Température corporelle : ${temp}°C`;
        if (parseFloat(temp) > 37.5) message += " ⚠️ Fièvre détectée";
        else message += " ✅ Normal";
        break;
      case 'location':
        const locations = ["Cabinet médical", "Domicile", "Pharmacie", "Hôpital"];
        const location = locations[Math.floor(Math.random() * locations.length)];
        newMetrics.location = location;
        message = `Position GPS mise à jour : ${location} ✅`;
        break;
    }
    
    setHealthMetrics(newMetrics);
    setNotification(message);
    
    // Clear notification after 5 seconds
    setTimeout(() => setNotification(""), 5000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-primary p-2 rounded-xl">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">HealthTracker</h1>
                <p className="text-sm text-muted-foreground">Système intelligent de suivi</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                Accueil
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Recherche
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Proposer
              </a>
            </nav>

            <form onSubmit={handleSearch} className="hidden md:flex items-center space-x-2">
              <Input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
              <Button type="submit" size="sm" className="shadow-button">
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>
          
          {/* Mobile search */}
          <form onSubmit={handleSearch} className="md:hidden mt-4 flex items-center space-x-2">
            <Input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="sm" className="shadow-button">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 animate-fade-in">
            Bienvenue sur HealthTracker
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Notre système intelligent de suivi de santé vous permet de surveiller vos paramètres vitaux 
            en temps réel avec des alertes personnalisées et un suivi précis.
          </p>
          <div className="flex items-center justify-center space-x-8 mt-8">
            <div className="flex items-center space-x-2 text-health-success">
              <Shield className="h-5 w-5" />
              <span className="font-medium">Sécurisé</span>
            </div>
            <div className="flex items-center space-x-2 text-health-primary">
              <Activity className="h-5 w-5" />
              <span className="font-medium">Temps réel</span>
            </div>
            <div className="flex items-center space-x-2 text-health-neutral">
              <Users className="h-5 w-5" />
              <span className="font-medium">Professionnel</span>
            </div>
          </div>
        </div>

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
          <Card className="shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-health-danger">
                <Heart className="h-5 w-5 animate-pulse-health" />
                <span>Fréquence Cardiaque</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-2">
                {healthMetrics.heartRate} <span className="text-lg font-normal text-muted-foreground">bpm</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Dernière mesure</p>
              <Button 
                onClick={() => simulateReading('heart')} 
                className="w-full bg-health-danger hover:bg-health-danger/90 shadow-button"
              >
                <Heart className="h-4 w-4 mr-2" />
                Mesurer
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-health-warning">
                <Thermometer className="h-5 w-5" />
                <span>Température</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-2">
                {healthMetrics.temperature}<span className="text-lg font-normal text-muted-foreground">°C</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Température corporelle</p>
              <Button 
                onClick={() => simulateReading('temperature')} 
                className="w-full bg-health-warning hover:bg-health-warning/90 shadow-button"
              >
                <Thermometer className="h-4 w-4 mr-2" />
                Mesurer
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-health-success">
                <MapPin className="h-5 w-5" />
                <span>Localisation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-foreground mb-2">
                {healthMetrics.location}
              </div>
              <p className="text-sm text-muted-foreground mb-3">Position GPS actuelle</p>
              <Button 
                onClick={() => simulateReading('location')} 
                className="w-full bg-health-success hover:bg-health-success/90 shadow-button"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Localiser
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info Section */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card className="shadow-card bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="text-primary">Fonctionnalités Avancées</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-success rounded-full"></div>
                <span className="text-muted-foreground">Surveillance continue 24h/24</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-primary rounded-full"></div>
                <span className="text-muted-foreground">Alertes intelligentes personnalisées</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-warning rounded-full"></div>
                <span className="text-muted-foreground">Historique détaillé des données</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-health-danger rounded-full"></div>
                <span className="text-muted-foreground">Connexion avec professionnels de santé</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card bg-gradient-card border-0">
            <CardHeader>
              <CardTitle className="text-primary">Sécurité & Confidentialité</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground">
                Vos données de santé sont protégées par un chiffrement de bout en bout et 
                stockées selon les normes RGPD les plus strictes.
              </p>
              <div className="flex items-center space-x-2 text-health-success">
                <Shield className="h-4 w-4" />
                <span className="font-medium">Certification médicale ISO 27001</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;