import { Shield, Activity, Users } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { Highlight } from "@/components/ui/Highlight";

const HeroSection = () => {
  const { searchTerm } = useSearch();
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-foreground mb-4 animate-fade-in">
        <Highlight text="Bienvenue dans notre système intelligent" search={searchTerm} />
      </h2>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
        <Highlight text="Notre système intelligent permet de suivre en temps réel la fréquence cardiaque, la température corporelle et la localisation GPS des utilisateurs. Les alertes sont envoyées automatiquement en cas de danger." search={searchTerm} />
      </p>
      <div className="flex items-center justify-center space-x-8 mt-8">
        <div className="flex items-center space-x-2 text-health-success">
          <Shield className="h-5 w-5" />
          <span className="font-medium"><Highlight text="Sécurisé" search={searchTerm} /></span>
        </div>
        <div className="flex items-center space-x-2 text-health-primary">
          <Activity className="h-5 w-5" />
          <span className="font-medium"><Highlight text="Temps réel" search={searchTerm} /></span>
        </div>
        <div className="flex items-center space-x-2 text-health-neutral">
          <Users className="h-5 w-5" />
          <span className="font-medium"><Highlight text="Professionnel" search={searchTerm} /></span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
