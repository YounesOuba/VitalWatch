import { useState } from "react";
import { useSearch } from "@/context/SearchContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Home, Info, Mail, Menu } from "lucide-react";
import { Watch } from "lucide-react";
import { Link } from "react-router-dom";

import img1 from '@/assets/logo12.png';
import img2 from '@/assets/logofaculte1.png';

const Header = () => {
  const { searchTerm, setSearchTerm } = useSearch();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Optionally trigger a global search event or navigation
  };

  return (
    <div>
      {/* Toggle Button for mobile */}
      <button
        className="fixed top-4 left-4 z-50 bg-blue-700 text-white rounded-full p-2 shadow-lg md:hidden"
        onClick={() => setSidebarOpen((open) => !open)}
        aria-label={sidebarOpen ? "Masquer la barre latérale" : "Afficher la barre latérale"}
      >
        <Menu className="h-6 w-6" />
      </button>
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-blue-950 border-r border-border flex flex-col z-40 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex flex-col items-center py-8">
          <div className="flex items-center justify-center mb-10">
            <div className="flex items-center gap-4 bg-white/90 px-4 py-2 rounded-full shadow-lg border border-gray-200">
              <img 
                src={img1} 
                alt="Logo 1" 
                className="h-20 w-auto -mr-2 -my-2 object-contain" 
              />
              <span className="text-gray-400 -ml-4 -mr-2">|</span>
              <img 
                src={img2} 
                alt="Logo 2" 
                className="h-20 w-auto -my-2 object-contain" 
              />
            </div>
          </div>
          <nav className="flex flex-col text-white w-full items-center gap-6 mb-8">
            <form onSubmit={handleSearch} className="flex text-blue-950 items-center space-x-2 w-full px-6">
              <Input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
              <Button type="submit" size="sm" className="shadow-button">
                <Search className="h-4 w-4" />
              </Button>
            </form>
            <Link to="/" className="flex items-center w-full px-6 py-3 rounded-lg hover:bg-blue-800 text-white hover:text-primary transition-colors font-medium space-x-2">
              <Home className="h-5 w-5" />
              <span>Accueil</span>
            </Link>
            <Link to="/about" className="flex items-center w-full px-6 py-3 rounded-lg hover:bg-blue-800 text-white hover:text-primary transition-colors font-medium space-x-2">
              <Info className="h-5 w-5" />
              <span>À propos</span>
            </Link>
            <Link to="/devices" className="flex items-center w-full px-6 py-3 rounded-lg hover:bg-blue-800 text-white hover:text-primary transition-colors font-medium space-x-2">
              <Watch className="h-5 w-5" />
              <span>Appareils</span>
            </Link>
            <Link to="/contact" className="flex items-center w-full px-6 py-3 rounded-lg hover:bg-blue-800 text-white hover:text-primary transition-colors font-medium space-x-2">
              <Mail className="h-5 w-5" />
              <span>Contact</span>
            </Link>
          </nav>
        </div>
      </aside>
    </div>
  );
};

export default Header;
