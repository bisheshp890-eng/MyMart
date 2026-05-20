import { useState, useEffect } from "react";
import { Phone, MapPin, Clock, Menu, X, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenQuoteModal: (serviceType?: string) => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Fleet Fueling", href: "#fleet" },
    { name: "Convenience Store", href: "#convenience" },
    { name: "Air & Vacuum Station", href: "#utility" },
    { name: "Customer Reviews", href: "#reviews" },
    { name: "Location & Hours", href: "#location" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-brand-teal text-white text-xs py-2 px-4 border-b border-brand-cyan/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-4 text-slate-200">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              Littleton Local Service Station
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="h-3 w-3 text-brand-yellow" />
              4550 S Kipling St, Littleton, CO
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-brand-yellow" />
              Opens at 6:00 AM Wed
            </span>
            <span className="flex items-center gap-1 text-slate-200">
              <Star className="h-3 w-3 fill-brand-yellow text-brand-yellow" />
              4.1 (14 Reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled
            ? "bg-brand-dark/95 backdrop-blur-md shadow-lg border-b border-brand-teal/20 py-2"
            : "bg-brand-dark py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="bg-brand-teal hover:bg-brand-cyan transition-colors px-3 py-1.5 rounded-md border border-brand-cyan/30 flex items-center justify-center">
              <span className="font-display font-extrabold text-brand-yellow tracking-wider text-xl group-hover:scale-105 transition-transform">
                MY MART
              </span>
            </div>
            <div className="hidden sm:block leading-none">
              <span className="text-white font-display text-xs font-semibold block tracking-wider">
                LITTLETON
              </span>
              <span className="text-brand-cyan font-mono text-[9px] block">
                LOCAL B2B & UTILITY
              </span>
            </div>
          </a>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="hover:text-brand-yellow transition-colors cursor-pointer text-left"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Quick Call Out Elements */}
          <div className="flex items-center gap-3">
            {/* Click to Call CTA */}
            <a
              href="tel:(303)933-0093"
              id="header-call-btn"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full lg:rounded-lg py-2.5 px-3 md:px-4 text-sm font-semibold shadow-md active:scale-95 transition-all scroll-smooth"
            >
              <Phone className="h-4 w-4 animate-bounce" />
              <span className="hidden sm:inline">Call (303) 933-0093</span>
              <span className="sm:hidden text-xs font-bold leading-none">Call Now</span>
            </a>

            {/* Request Quote Button */}
            <button
              onClick={() => onOpenQuoteModal()}
              id="header-quote-btn"
              className="hidden md:inline-flex bg-brand-yellow hover:bg-brand-amber text-brand-dark font-display font-extrabold text-sm uppercase tracking-wider py-2.5 px-5 rounded-lg border-b-4 border-brand-amber/80 hover:border-brand-amber/40 active:border-b-0 hover:translate-y-[2px] active:translate-y-[4px] cursor-pointer transition-all shadow"
            >
              Request Quote
            </button>

            {/* Mobile Nav Toggle */}
            <button
              className="lg:hidden p-2 text-slate-300 hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-900 border-b border-brand-teal/20"
            >
              <div className="px-4 py-3 space-y-2 flex flex-col">
                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left w-full py-2.5 text-slate-300 border-b border-slate-800/50 hover:text-brand-yellow transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
                <div className="sm:hidden grid grid-cols-2 gap-2 pt-3">
                  <a
                    href="tel:(303)933-0093"
                    className="flex items-center justify-center gap-1.5 bg-emerald-600 py-3 rounded-lg text-white text-xs font-bold"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Dial Station
                  </a>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenQuoteModal();
                    }}
                    className="bg-brand-yellow py-3 rounded-lg text-slate-950 text-xs font-bold"
                  >
                    Get B2B Quote
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
