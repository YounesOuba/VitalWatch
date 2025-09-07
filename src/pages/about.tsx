import Header from "@/components/layout/Header";
import HeroSection from "@/components/layout/HeroSection";
import { useSearch } from "@/context/SearchContext";
import { Highlight } from "@/components/ui/Highlight";

const About = () => {
  const { searchTerm } = useSearch();
  return (
    <div className="min-h-screen bg-background flex">
      <Header />
      <main className="ml-64 flex-1 bg-blue-100 container mx-auto py-8">
        <HeroSection />
        <section className="w-full mx-auto bg-card rounded-lg shadow-card p-8 mt-8">
          <h2 className="text-3xl font-bold mb-4 text-primary">
            <Highlight text="À propos de la plateforme" search={searchTerm} />
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            <Highlight text="Notre plateforme est un système intelligent de suivi de santé conçu pour améliorer la sécurité et le bien-être des utilisateurs. Grâce à des capteurs connectés, elle permet de surveiller en temps réel :" search={searchTerm} />
          </p>
          <ul className="list-disc list-inside text-foreground mb-6">
            <li><Highlight text="La fréquence cardiaque" search={searchTerm} /></li>
            <li><Highlight text="La température corporelle" search={searchTerm} /></li>
            <li><Highlight text="La localisation GPS" search={searchTerm} /></li>
          </ul>
          <p className="text-lg text-muted-foreground mb-6">
            <Highlight text="En cas de situation anormale ou de danger, des alertes automatiques sont générées afin d’assurer une réaction rapide et efficace. Ce système innovant offre une solution fiable pour le suivi médical à distance et contribue à renforcer la prévention et la protection des personnes." search={searchTerm} />
          </p>
          <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <span className="font-semibold text-primary">Nouveau :</span> <Highlight text="Notre équipe travaille à intégrer l’intelligence artificielle pour une analyse prédictive des données et des recommandations personnalisées." search={searchTerm} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;