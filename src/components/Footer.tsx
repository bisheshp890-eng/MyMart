import { Phone, MapPin, Clock, Award, ShieldAlert, Heart, HelpCircle, ExternalLink } from "lucide-react";
import { useState } from "react";
import { FAQItem } from "../types";

interface FooterProps {
  onOpenQuoteModal: (serviceType?: string) => void;
}

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How do I apply for a MyMart B2B Fleet Account?",
      answer: "You can apply directly online by clicking 'Request Quote' or clicking our Fleet Savings calculator. Fill in your business details or call our desk at (303) 933-0093. Account activations are usually processed within 1 business day."
    },
    {
      question: "What fuel types are supported at 4550 S Kipling St commercial bays?",
      answer: "We support both Regular Unleaded 87 Gasoline and Premium Clean-Flow Diesel. Our bays are built with wide access clearances to accommodate oversized commercial work vans, utility trucks, and medium duty haulers easily."
    },
    {
      question: "Can I pre-order bulk items from the convenience store?",
      answer: "Yes! We specialize in staging full cases of Coca-Cola, Sprite, energy drinks, juices, and bulk frozen novelty ice cream items. Submit a wholesale pre-order request on our form or dial our store line (303) 933-0093 to specify products and schedule staging."
    },
    {
      question: "Is the outdoor tire Air and vacuum station open 24/7?",
      answer: "Yes, our heavy-duty Air and Vacuum tire utilities outside are operational 24/7. It costs $2.00 in deposit coins or credit swipes, and benefits from high-definition security lights for driver peace of mind."
    }
  ];

  return (
    <footer id="location" className="bg-slate-900 text-white pt-16 pb-28 lg:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Core FAQ section to increase SEO indexability */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-10">
            <span className="text-[10px] bg-brand-teal/40 text-brand-yellow font-bold uppercase tracking-widest font-mono py-1 px-3 rounded-full border border-brand-teal/20">
              Quick Answers & FAQ
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mt-3">
              Frequently Asked Littleton Service Questions
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center text-sm md:text-base font-semibold hover:text-brand-yellow transition-colors font-display"
                  >
                    <span>{faq.question}</span>
                    <span className="text-brand-cyan text-lg leading-none shrink-0 font-mono ml-3 select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-400 leading-relaxed border-t border-slate-900">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Info Grid Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-slate-800 pt-16 pb-8">
          
          {/* Brand & Mission - 4 cols */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand-teal px-3 py-1 bg-opacity-80 rounded text-brand-yellow font-display font-extrabold text-lg tracking-wider">
                MY MART
              </div>
              <span className="text-xs text-slate-400 font-mono">EST. Littleton</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serving the Littleton, Colorado neighborhood since 2018. We provide top-tier retail fuels, customized B2B fleet discounts, high-volume snack pre-orders, and emergency highway amenities. Focused on local business empowerment and friendly guest service.
            </p>
            <div className="flex gap-2.5 text-xs font-semibold pt-1 text-brand-yellow">
              <span className="flex items-center gap-1.5 bg-brand-teal/20 px-2.5 py-1 rounded border border-brand-teal/15">
                <Award className="h-3.5 w-3.5" />
                CO Small Business Support
              </span>
            </div>
          </div>

          {/* Quick links - 3 cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Operational Hubs
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs text-slate-400">
              <a href="#fleet" className="hover:text-brand-yellow transition-colors">Commercial Fleet Diesel program</a>
              <a href="#convenience" className="hover:text-brand-yellow transition-colors">Soft Drinks & Ice Cream Wholesale</a>
              <a href="#utility" className="hover:text-brand-yellow transition-colors">Tire Air Pump & Heavy floor Vacuum</a>
              <a href="#reviews" className="hover:text-brand-yellow transition-colors">Customer Review Boards</a>
              <a
                href="https://maps.google.com/?q=MyMart+4550+S+Kipling+St+Littleton+CO+80127"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-yellow transition-colors flex items-center gap-1"
              >
                Directions via GPS Maps
                <ExternalLink className="h-3 w-3 inline" />
              </a>
            </div>
          </div>

          {/* Location & Details - 5 cols */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Physical Depot Coordinates
            </h4>

            <div className="space-y-3.5 text-slate-300 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">MyMart Littleton Depot</p>
                  <p className="text-slate-400 mt-1">4550 S Kipling St, Littleton, CO 80127</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">Plus Code: JVMR+C6 Littleton, Colorado</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Weekly Store Hours</p>
                  <p className="text-slate-400 mt-1">Open Daily: 6:00 AM - 10:00 PM</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">Physical store access during standard operating hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Direct Line Callback</p>
                  <p className="text-brand-cyan hover:underline font-bold mt-1 text-sm">
                    <a href="tel:(303)933-0093">(303) 933-0093</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Legal copy */}
        <div className="border-t border-slate-800 pt-8 mt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
          <p>© 2026 MyMart Littleton Depot. All Rights Reserved. Littleton B2B Fleet Fueling Programs.</p>
          <div className="flex items-center gap-1.5">
            <span>PCI Security DSS Verified</span>
            <span>•</span>
            <span>Littleton Community Member</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
