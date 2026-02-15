import { useState, useEffect } from "react";
import { cn } from "../utils/cn";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5",
        scrolled ? "glass bg-background-dark/90" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="material-icons text-white text-sm">play_arrow</span>
          </div>
          <span className="text-xl font-bold tracking-tight uppercase text-white">
            Synth<span className="text-primary">Studio</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <a
            className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
            href="#work"
          >
            Work
          </a>
          <a
            className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
            href="#services"
          >
            Services
          </a>
          <a
            className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
            href="#about"
          >
            Process
          </a>
          <a
            className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-all"
            href="#contact"
          >
            Get a Quote
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-icons">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-6">
           <a
            className="text-lg font-medium text-slate-300 hover:text-primary transition-colors"
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
          >
            Work
          </a>
          <a
            className="text-lg font-medium text-slate-300 hover:text-primary transition-colors"
            href="#services"
             onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </a>
          <a
            className="text-lg font-medium text-slate-300 hover:text-primary transition-colors"
            href="#about"
             onClick={() => setMobileMenuOpen(false)}
          >
            Process
          </a>
          <a
            className="w-full text-center px-5 py-3 bg-primary text-white text-lg font-medium rounded-lg hover:bg-primary/90 transition-all"
            href="#contact"
             onClick={() => setMobileMenuOpen(false)}
          >
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  );
};
