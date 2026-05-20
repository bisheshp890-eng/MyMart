import { Fuel, Coffee, Wind, Compass, Star, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

interface ServicesGridProps {
  onOpenQuoteModal: (serviceType: string) => void;
}

export default function ServicesGrid({ onOpenQuoteModal }: ServicesGridProps) {
  const services = [
    {
      id: "fleet",
      icon: Fuel,
      title: "B2B Fleet Fueling & High-Flow Diesel",
      subtitle: "Commercial-grade fueling for trucks, delivery vans, and work vehicles in Littleton.",
      description: "Keep your local construction crews, landscape fleets, or delivery vans moving with Littleton's friendly fueling depot. Our physical storefront features classic brick pillars, transparent entryways with vibrant window posters, and a prominent yellow lettered 'MY MART' logo displayed over our trademark blue-teal fascia. We provide easy-ingress, high-clearance bays along with full IRS fleet tax integration, B2B billing terms, and bulk volume pricing.",
      badge: "Commercial Bulk Program",
      bullets: [
        "Trademark uppercase yellow sign 'MY MART' over high-visibility teal fascia",
        "Save up to 15¢ per gallon on bulk regular unleaded or high-flow diesel",
        "Driver PIN security prompts, automated distance tracking, and card verification",
        "Worry-free ingress and spacious clearance for heavy-duty commercial vehicles"
      ],
      primaryCTA: "Apply For Fleet Program",
      secondaryText: "Starts with 2+ vehicles"
    },
    {
      id: "convenience",
      icon: Coffee,
      title: "Bulk Snacks, Soda, & Ice Cream Catering",
      subtitle: "Stock your business breakrooms, construction sites, local school events, or group parties.",
      description: "Step onto our classic white and beige checkered tiled floor to browse a vast, fresh, and hand-categorized warehouse inventory. We keep a massive wall of crimson-red Coca-Cola cases, green Sprite box packs, neon energy drinks, and cold beverages lined up right in front of our walk-in back coolers. If you need wholesale catering, we pre-stage entire lots of sodas and frozen novelty treats.",
      badge: "Event & Business Bulk Supply",
      bullets: [
        "Floors and walls stacked with complete crimson Coca-Cola box cases and green Sprite cartons",
        "Authentic glass sliding-lid Smartwell chest freezer with neatly categorized steel wire bins",
        "Quick access to rocket pops, rich dessert sandwiches, and premium chocolate cones",
        "Set on our beautiful signature cream & beige checkerboard tile floor layout"
      ],
      primaryCTA: "Request Bulk Snack Quote",
      secondaryText: "Snack packages from $49"
    },
    {
      id: "utility",
      icon: Wind,
      title: "24/7 Outdoor Utility Station (Air & Vac)",
      subtitle: "High-powered tire calibration, deep floor vacuums, propane refill, & clean ATM access.",
      description: "Calibrate tires or vacuum out service cabins before hitting Kipling or C-470. Located outside, our heavy-duty silver cylinder AIR VAC terminal features crisp red branding panels, structured user directions, and durable dual-hose equipment. It runs 24/7 at exactly $2.00 in coins or swipe, set against our bright nighttime convenience store window.",
      badge: "24/7 Fleet Utility Access",
      bullets: [
        "Polished commercial silver cylinder AIR VAC unit with crisp red text highlights",
        "User-friendly instructions panel specifying exactly $2.00 deposit",
        "Deep-suction passenger floor vacuum and robust compressed air tire gauge lines",
        "Bright, secure nighttime lighting setup for safe and immediate utility operations"
      ],
      primaryCTA: "Book Propane / Air Vac Reservation",
      secondaryText: "Fleet utility plans available"
    }
  ];

  return (
    <section id="services-hub" className="py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-brand-teal uppercase tracking-widest font-mono bg-brand-teal/5 py-1 px-3 rounded-full">
            Our Littleton Services
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight mt-3">
            Premium Fuel, Fleet Programs, & Bulk Local Services
          </h2>
          <p className="text-lg text-slate-600 mt-4 leading-relaxed">
            From heavy-duty diesel to business beverage pre-orders and emergency support equipment, MyMart is Littleton’s most comprehensive local utility station.
          </p>
        </div>

        {/* Detailed Services list/stack */}
        <div className="space-y-24">
          {services.map((srv, idx) => {
            const IconComponent = srv.icon;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={srv.id}
                id={srv.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Text Content Block - takes 7 columns on desktop */}
                <div className={`space-y-6 lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-brand-teal/10 text-brand-teal">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold text-brand-teal uppercase tracking-wider font-mono">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tight">
                    {srv.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed text-base">
                    {srv.description}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {srv.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-slate-700 text-sm">
                        <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                    <button
                      onClick={() => onOpenQuoteModal(srv.title)}
                      className="bg-brand-teal hover:bg-brand-cyan text-white font-semibold py-3.5 px-6 rounded-lg shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <span>{srv.primaryCTA}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-500 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      <span>{srv.secondaryText}</span>
                    </div>
                  </div>
                </div>

                {/* Styled Visual Metric / Terminal Block - takes 5 columns on desktop */}
                <div className={`lg:col-span-5 space-y-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  
                  {srv.id === "fleet" && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 text-slate-200 font-sans">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Fleet Fuel Terminal #02</span>
                        </div>
                        <span className="text-xs font-extrabold bg-brand-yellow text-slate-950 px-2 py-0.5 rounded uppercase font-mono">ACTIVE</span>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Standard Fuels</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="h-3 w-3 rounded-full bg-emerald-500"></span>
                            <span className="text-sm font-bold text-white">Regular Unleaded 87 Octane Gas</span>
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Commercial Fuels</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="h-3 w-3 rounded-full bg-brand-teal"></span>
                            <span className="text-sm font-bold text-white">Premium High-Flow Diesel Fuel</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800/60 font-mono text-xs space-y-2">
                        <div className="flex justify-between border-b border-slate-800 pb-1.5 text-slate-400 font-bold">
                          <span>Monthly Volume (Gal)</span>
                          <span>Discount Tier</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>500 - 1,499 gal</span>
                          <span className="text-emerald-400 font-bold">-5¢ / gallon</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>1,500 - 4,999 gal</span>
                          <span className="text-emerald-400 font-bold">-10¢ / gallon</span>
                        </div>
                        <div className="flex justify-between text-white font-bold">
                          <span>5000+ gal</span>
                          <span className="text-brand-yellow font-black">-15¢ / gallon</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-2 border-t border-slate-800/50">
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                          <span>IRS Form 637 Registered</span>
                        </div>
                        <span>Odometer Login Required</span>
                      </div>
                    </div>
                  )}

                  {srv.id === "convenience" && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 text-slate-200 font-sans relative overflow-hidden">
                      {/* Checkered style bar representation */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div key={i} className={`flex-1 h-full ${i % 2 === 0 ? "bg-amber-100/40" : "bg-slate-950"}`} />
                        ))}
                      </div>

                      <div className="flex justify-between items-center border-b border-slate-800 pb-4 pt-1">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
                          <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Warehouse Staging Slots</span>
                        </div>
                        <span className="text-xs font-extrabold bg-orange-500 text-slate-950 px-2 py-0.5 rounded uppercase font-mono">READY</span>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-200">Coca-Cola (Crimson Cases)</span>
                            <span className="text-slate-400">12-Pack Boxes</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-red-600 rounded-full" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-200">Sprite (Green Cartons)</span>
                            <span className="text-slate-400">Bulk box packs</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full w-[75%] bg-emerald-500 rounded-full" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-200">Chest Freezer Novelties</span>
                            <span className="text-slate-400">Smartwell Sliders</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full w-[100%] bg-blue-400 rounded-full" />
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800/60 font-mono text-[11px] space-y-2">
                        <p className="text-slate-400 border-b border-slate-800 pb-1 text-xs font-bold uppercase tracking-wider">Facility Layout Model</p>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Floor Surface:</span>
                          <span className="text-slate-200 leading-none">Cream-Beige Checkered Tile</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Cold Vault:</span>
                          <span className="text-slate-200 leading-none">Vibrant walk-in cooler rows</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Ice Cream Cabinet:</span>
                          <span className="text-slate-200 leading-none">Fully stocked Smartwell Unit</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-500 italic text-center pt-1 border-t border-slate-800/50">
                        Pre-orders logged and staged systematically for fast roadside loading.
                      </p>
                    </div>
                  )}

                  {srv.id === "utility" && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 text-slate-200 font-sans">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                          <span className="text-xs font-mono tracking-wider text-slate-400 uppercase">Utility Station Terminal</span>
                        </div>
                        <span className="text-xs font-extrabold bg-slate-800 text-slate-300 px-2 py-0.5 rounded uppercase font-mono">24/7 ONLINE</span>
                      </div>

                      <div className="flex items-center justify-center py-6 bg-slate-950/80 rounded-xl border border-slate-800 font-mono relative overflow-hidden">
                        <div className="absolute top-2 left-3 text-[9px] text-slate-500 uppercase tracking-wider">Digital Calibrator Status</div>
                        <div className="text-center space-y-1">
                          <span className="text-slate-400 text-xs block font-bold">DEPOSIT DUE</span>
                          <span className="text-3xl font-black text-red-500 tracking-widest">$2.00</span>
                          <span className="text-[10px] text-slate-400 block">COINS / PHONE SWIPE OR CHIP</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                          <span className="text-[10px] text-slate-500 block font-mono uppercase tracking-wider">Compressor Range</span>
                          <span className="text-sm font-bold text-white mt-1 block">Up to 90 PSI</span>
                        </div>
                        <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                          <span className="text-[10px] text-slate-500 block font-mono uppercase tracking-wider">Vacuum Suction</span>
                          <span className="text-sm font-bold text-white mt-1 block">Robust Dual Hose</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-slate-400 pt-2 border-t border-slate-800/50 font-mono">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Unit Chassis:</span>
                          <span className="text-slate-200">Heavy stainless steel cylinder</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Availability:</span>
                          <span className="text-emerald-400 font-bold">Open 24/7 Daily</span>
                        </div>
                        <span className="block text-[10px] text-slate-500 italic text-center pt-1 mt-1 border-t border-slate-850">
                          Heavy duty multi-hose outdoor compressor terminal.
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Trust highlight box centered around Littleton site standards */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-sm flex items-start gap-3">
                    <span className="p-1 px-1.5 bg-yellow-400 text-slate-950 font-display font-extrabold text-[10px] uppercase rounded tracking-wider leading-none">
                      Facility Standard
                    </span>
                    <p className="text-xs text-slate-500 leading-normal italic">
                      "Specifications and layout match the physical MyMart equipment located at 4550 S Kipling St, Littleton."
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
