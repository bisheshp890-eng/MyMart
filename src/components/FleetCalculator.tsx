import { useState } from "react";
import { Coins, ChevronRight, CheckCircle, Calculator, PhoneCall } from "lucide-react";
import { motion } from "motion/react";

interface FleetCalculatorProps {
  onOpenQuoteModal: (serviceType: string, customMessage: string) => void;
}

export default function FleetCalculator({ onOpenQuoteModal }: FleetCalculatorProps) {
  const [fleetSize, setFleetSize] = useState<number>(8);
  const [monthlyGallons, setMonthlyGallons] = useState<number>(200);
  const [fuelType, setFuelType] = useState<"gas" | "diesel">("diesel");

  // Determine discount tier based on fleet size (5c, 8c, 12c, 15c per gallon)
  let discountPerGallon = 0.05;
  if (fleetSize > 40) {
    discountPerGallon = 0.15;
  } else if (fleetSize > 15) {
    discountPerGallon = 0.12;
  } else if (fleetSize > 5) {
    discountPerGallon = 0.08;
  }

  const totalMonthlyGallons = fleetSize * monthlyGallons;
  const monthlySavings = totalMonthlyGallons * discountPerGallon;
  const annualSavings = monthlySavings * 12;

  const handleApplyDiscount = () => {
    const detailMessage = `Calculated fleet savings: ${fleetSize} vehicles using ${monthlyGallons} gallons/mo each. Estimated annual savings: $${annualSavings.toFixed(2)}`;
    onOpenQuoteModal(`${fuelType === "diesel" ? "Diesel" : "Gasoline"} Fleet Fuels`, detailMessage);
  };

  return (
    <section id="fleet" className="py-20 bg-brand-dark text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context Branding */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold text-brand-yellow uppercase tracking-widest font-mono bg-brand-yellow/10 py-1.5 px-3 rounded-md">
              Interactive Cost Estimator
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white leading-none">
              Calculate Your Littleton Fleet Savings
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Why pay full retail for gas and high-flow diesel in Littleton? Our commercial B2B cards give you immediate discounts based on fueling volume. 
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex gap-3">
                <div className="bg-brand-teal text-brand-yellow p-1.5 h-7 w-7 rounded flex items-center justify-center shrink-0">
                  <span className="font-bold text-xs">5¢</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Tier 1: Starter Fleet</h4>
                  <p className="text-xs text-slate-400">1 to 5 Vehicles. Save 5¢ of every gallon logged.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-brand-teal text-brand-yellow p-1.5 h-7 w-7 rounded flex items-center justify-center shrink-0">
                  <span className="font-bold text-xs">8¢</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Tier 2: Growth Fleet</h4>
                  <p className="text-xs text-slate-400">6 to 15 Vehicles. Earn 8¢ off per gallon on wholesale billing.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-brand-teal text-brand-yellow p-1.5 h-7 w-7 rounded flex items-center justify-center shrink-0">
                  <span className="font-bold text-xs">12¢</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Tier 3: Enterprise Fleet</h4>
                  <p className="text-xs text-slate-400">16 to 40 Vehicles. Lock in 12¢ discounts with monthly invoicing terms.</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 italic">
              *Savings estimations adjusted for Colorado regional average fuel rates.
            </p>
          </div>

          {/* Right Column: Calculator Box */}
          <div className="lg:col-span-7 bg-slate-900 border border-brand-teal/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Calculator className="h-40 w-40 text-brand-cyan" />
            </div>

            <div className="flex items-center gap-2 mb-6">
              <div className="h-2.5 w-2.5 rounded-full bg-brand-yellow animate-ping"></div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan font-mono">
                Real-Time Fuel Math
              </span>
            </div>

            {/* Fuels Choice */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                Primary Fuel Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setFuelType("gas")}
                  className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                    fuelType === "gas"
                      ? "bg-brand-teal border border-brand-cyan text-white shadow-md"
                      : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Regular Unleaded Gas
                </button>
                <button
                  onClick={() => setFuelType("diesel")}
                  className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                    fuelType === "diesel"
                      ? "bg-brand-teal border border-brand-cyan text-white shadow-md"
                      : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Premium High-Flow Diesel
                </button>
              </div>
            </div>

            {/* Slider 1: Fleet Size */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                  Fleet Size (Vehicles)
                </label>
                <span className="bg-brand-teal/40 text-brand-yellow font-mono px-2.5 py-0.5 rounded text-sm font-bold border border-brand-teal/20">
                  {fleetSize} {fleetSize === 1 ? "Vehicle" : "Vehicles"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={fleetSize}
                onChange={(e) => setFleetSize(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>1 Van</span>
                <span>20 vehicles</span>
                <span>50 vehicles</span>
                <span>100+ Commercial Truck Fleet</span>
              </div>
            </div>

            {/* Slider 2: Gallons per vehicle */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                  Average Monthly Gallons <span className="text-slate-500 font-normal lowercase">per vehicle</span>
                </label>
                <span className="bg-brand-teal/40 text-brand-yellow font-mono px-2.5 py-0.5 rounded text-sm font-bold border border-brand-teal/20">
                  {monthlyGallons} Gallons
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="800"
                step="10"
                value={monthlyGallons}
                onChange={(e) => setMonthlyGallons(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>50 gal (Local)</span>
                <span>200 gal</span>
                <span>500 gal</span>
                <span>800 gal (Long-Haul)</span>
              </div>
            </div>

            {/* Savings Display */}
            <div className="bg-slate-950 rounded-xl p-5 border border-brand-teal/20 grid grid-cols-2 gap-4 items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#10a3ba] font-mono block">
                  Discount Level
                </span>
                <span className="text-2xl md:text-3xl font-display font-black text-white">
                  {(discountPerGallon * 100).toFixed(0)}¢<span className="text-xs text-slate-400 font-normal">/gal off</span>
                </span>
              </div>
              <div className="border-l border-slate-800 pl-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-yellow font-mono block">
                  ESTIMATED SAVINGS / YR
                </span>
                <span className="text-2xl md:text-3xl font-display font-black text-brand-yellow">
                  ${annualSavings.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>

            {/* CTA action */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleApplyDiscount}
                className="w-full bg-brand-yellow hover:bg-brand-amber text-slate-950 font-display font-black text-sm uppercase tracking-wider py-4 rounded-xl shadow-lg border-b-4 border-brand-amber/80 cursor-pointer active:translate-y-[1px] active:border-b-2 hover:-translate-y-[1px] transition-all flex items-center justify-center gap-2"
              >
                <span>Lock In This Pricing & Apply</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              
              <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-400 gap-2">
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                  No activation fees. No locked-in long contracts.
                </span>
                <a href="tel:(303)933-0093" className="text-brand-cyan hover:underline flex items-center gap-1 font-bold">
                  <PhoneCall className="h-3 w-3" />
                  Or set up over phone
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
