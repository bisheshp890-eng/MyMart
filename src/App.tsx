import { useState, useEffect } from "react";
import { Phone, ShieldCheck, Award, Zap, ChevronRight, Star, MapPin, Sparkles, CheckCircle2, Navigation, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import ServicesGrid from "./components/ServicesGrid";
import FleetCalculator from "./components/FleetCalculator";
import ReviewsSection from "./components/ReviewsSection";
import Footer from "./components/Footer";
import QuoteForm from "./components/QuoteForm";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("Diesel Premium Fleet Accounts");
  const [preselectedMessage, setPreselectedMessage] = useState("");
  const [activeAlert, setActiveAlert] = useState(true);

  // Helper to open modal with preselected parameters
  const handleOpenModal = (serviceType?: string, customMessage?: string) => {
    if (serviceType) {
      setPreselectedService(serviceType);
    } else {
      setPreselectedService("Diesel Premium Fleet Accounts");
    }
    
    if (customMessage) {
      setPreselectedMessage(customMessage);
    } else {
      setPreselectedMessage("");
    }
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col selection:bg-brand-yellow selection:text-slate-950">
      
      {/* Dynamic Announcement banner */}
      <AnimatePresence>
        {activeAlert && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-brand-yellow text-slate-950 text-center py-2 px-4 text-xs font-bold font-display tracking-wide relative flex items-center justify-center gap-2"
          >
            <span className="flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 fill-current animate-spin" />
              Littleton Local Offer: Sign up for B2B Fuel accounts today and get 15¢/gallon off for your first 30 days!
            </span>
            <button
              onClick={() => handleOpenModal("Regular Unleaded Gasoline", "First 30 days 15c discount inquiry")}
              className="underline hover:text-slate-800 ml-2 cursor-pointer font-black"
            >
              Apply Now
            </button>
            <button
              onClick={() => setActiveAlert(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-950 hover:text-red-800 p-1 font-mono text-xs font-bold"
              aria-label="Close Announcement"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header component */}
      <Header onOpenQuoteModal={handleOpenModal} />

      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-[#0d222b] to-[#0a171c] pt-20 pb-28 border-b border-brand-teal/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#095d6c,transparent_45%)] pointer-events-none opacity-40"></div>
        <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-brand-cyan/5 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Bold Copywriting */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap gap-2 items-center">
                <span className="inline-flex items-center gap-1.5 bg-brand-teal/30 border border-brand-cyan/20 px-3 py-1 rounded-full text-xs font-semibold text-brand-yellow">
                  <Award className="h-3.5 w-3.5" />
                  Independent Small Business Support
                </span>
                <span className="inline-flex items-center gap-1 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active Littleton Inbound Call Core
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-none">
                Littleton’s Core Hub for <span className="text-brand-yellow">Fleet Fuels</span> & B2B Snacks
              </h1>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
                Keep your commercial trucks, work vans, or local construction fleets loaded at <strong>MyMart</strong>. Littleton's physical station at 4550 S Kipling St provides premium fuels, high-flow pumps, and full cases of beverages pre-staged for bulk business pre-orders.
              </p>

              {/* Conversion bullet list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-yellow shrink-0" />
                  <span>Up to 15¢/gallon volume savings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-yellow shrink-0" />
                  <span>IRS tax compliance reporting</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-yellow shrink-0" />
                  <span>Smartwell Ice Cream & Coca-Cola wholesale</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-brand-yellow shrink-0" />
                  <span>24/7 heavy outdoor Air & Vac station</span>
                </div>
              </div>

              {/* Immediate conversion action layout */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                {/* Apply Fleet Button */}
                <button
                  onClick={() => handleOpenModal("Diesel Premium Fleet Accounts")}
                  className="bg-brand-yellow hover:bg-brand-amber text-slate-950 font-display font-black text-sm uppercase tracking-wider py-4.5 px-8 rounded-xl shadow-lg border-b-4 border-brand-amber/85 hover:border-brand-amber/40 cursor-pointer active:translate-y-[1px] active:border-b-2 hover:-translate-y-[1px] transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <span>Apply for Fleet Pricing</span>
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>

                {/* Dial Center Button */}
                <a
                  href="tel:(303)933-0093"
                  className="bg-slate-950 hover:bg-slate-900 text-white border border-slate-800 font-semibold py-4 px-8 rounded-xl shadow-md text-center flex items-center justify-center gap-2.5 active:scale-95 transition-all"
                >
                  <Phone className="h-5 w-5 text-emerald-500 animate-pulse" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-mono tracking-widest text-left uppercase leading-none">Instant Callback Desk</span>
                    <span className="block text-sm font-bold leading-tight">(303) 933-0093</span>
                  </div>
                </a>
              </div>

              {/* Verified metadata for lead validation */}
              <p className="text-[10px] text-slate-400 italic">
                *Active telephone desk response in 15 minutes. Locally claimed small business entity.
              </p>

            </div>

            {/* Right Column: Composite Visual Card Stack (Digital Hub Monitor instead of image) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-950 border border-brand-teal/30 p-6 space-y-6">
                
                {/* Visual Header */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-yellow font-mono tracking-wider">Littleton, Colorado Hub</span>
                    <h3 className="text-lg font-black text-white font-display mt-0.5">MyMart Station #01</h3>
                  </div>
                  <div className="bg-brand-teal/15 px-2.5 py-1 rounded border border-brand-teal/20 flex items-center gap-1.5 text-xs font-mono text-brand-cyan font-bold">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>ONLINE</span>
                  </div>
                </div>

                {/* Facility stats list */}
                <div className="space-y-4">
                  <div className="bg-slate-900 border border-slate-800/50 rounded-xl p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal mt-0.5">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 font-mono block">Physical Address</span>
                        <p className="text-slate-100 font-bold text-sm mt-0.5">4550 S Kipling St, Littleton</p>
                        <p className="text-slate-400 text-xs">Easy entrance off-ramp near C-470 highway</p>
                      </div>
                    </div>
                  </div>

                  {/* Active Services Board */}
                  <div className="space-y-2 text-xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Service Capabilities</span>
                    <div className="grid grid-cols-2 gap-2 text-slate-300">
                      <div className="p-2 border border-slate-800 rounded bg-slate-900/40 flex items-center gap-1.5 font-medium">
                        <div className="h-1.5 w-1.5 rounded-full bg-brand-yellow"></div>
                        <span>High-Flow Diesel</span>
                      </div>
                      <div className="p-2 border border-slate-800 rounded bg-slate-900/40 flex items-center gap-1.5 font-medium">
                        <div className="h-1.5 w-1.5 rounded-full bg-brand-cyan"></div>
                        <span>B2B Fleet regular</span>
                      </div>
                      <div className="p-2 border border-slate-800 rounded bg-slate-900/40 flex items-center gap-1.5 font-medium">
                        <div className="h-1.5 w-1.5 rounded-full bg-orange-400"></div>
                        <span>Case Beverage Staging</span>
                      </div>
                      <div className="p-2 border border-slate-800 rounded bg-slate-900/40 flex items-center gap-1.5 font-medium">
                        <div className="h-1.5 w-1.5 rounded-full bg-red-400"></div>
                        <span>24/7 Outdoor Air & Vac</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating & hours block */}
                <div className="flex justify-between items-center text-xs py-2.5 bg-slate-900/50 border border-slate-850 p-3 rounded-xl">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow" />
                    <strong>4.1 Rating</strong> (Local Map Verified)
                  </span>
                  <span className="text-slate-450 font-mono text-[11px]">Open 6 AM - 10 PM</span>
                </div>

              </div>

              {/* Extra micro statistics panel below */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3 flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-500 font-mono uppercase">Average savings</span>
                    <span className="block text-[11px] font-bold text-white">Save Up to $1,800/yr</span>
                  </div>
                </div>
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3 flex items-center gap-2">
                  <div className="p-1.5 bg-brand-cyan/10 text-brand-cyan rounded-lg">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-500 font-mono uppercase">Staged delivery</span>
                    <span className="block text-[11px] font-bold text-white">100% Case Staged Staging</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Main Services Grid with 4 user images embedded */}
      <ServicesGrid onOpenQuoteModal={handleOpenModal} />

      {/* Interactive Savings Calculator */}
      <FleetCalculator onOpenQuoteModal={handleOpenModal} />

      {/* Trust & Local Map reviews board */}
      <ReviewsSection />

      {/* Main Footer and FAQ section */}
      <Footer onOpenQuoteModal={handleOpenModal} />

      {/* HIGH CONVERTING MOBILE STICKY BOTTOM BAR */}
      {/* Centered click-to-dial and fast-lead panels */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-brand-teal/40 p-3 z-30 shadow-[0_-10px_20px_rgba(0,0,0,0.5)] grid grid-cols-2 gap-3">
        <a
          href="tel:(303)933-0093"
          className="flex items-center justify-center gap-2 bg-emerald-600 active:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-center text-xs tracking-wider"
        >
          <Phone className="h-4 w-4" />
          Dial (303) 933-0093
        </a>
        <button
          onClick={() => handleOpenModal("Diesel Premium Fleet Accounts")}
          className="bg-brand-yellow active:bg-brand-amber text-slate-950 font-display font-black py-3 px-4 rounded-xl text-center text-xs tracking-wider uppercase"
        >
          Get B2B Quote
        </button>
      </div>

      {/* Backdrops QuoteForm popup */}
      <QuoteForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedService={preselectedService}
        preselectedMessage={preselectedMessage}
      />

    </div>
  );
}
