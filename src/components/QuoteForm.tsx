import React, { useState, useEffect, FormEvent } from "react";
import { X, CheckCircle, ShieldCheck, Mail, Phone, Calendar, ClipboardCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LeadSubmission } from "../types";

interface QuoteFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  preselectedMessage?: string;
}

export default function QuoteForm({ isOpen, onClose, preselectedService = "Diesel Premium Fleet Accounts", preselectedMessage = "" }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    serviceRequested: preselectedService,
    fleetSize: "1-5",
    estimatedGallons: "100-500 gal/mo",
    message: preselectedMessage,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<LeadSubmission | null>(null);

  // Sync state if preselected variables change
  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, serviceRequested: preselectedService }));
    }
    if (preselectedMessage) {
      setFormData(prev => ({ ...prev, message: preselectedMessage }));
    }
  }, [preselectedService, preselectedMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) return;

    setIsSubmitting(true);

    // Simulate reliable API endpoint ingestion
    setTimeout(() => {
      const generatedLead: LeadSubmission = {
        id: `lead-${Math.floor(100000 + Math.random() * 900000)}`,
        name: formData.name,
        companyName: formData.companyName || undefined,
        email: formData.email,
        phone: formData.phone,
        serviceRequested: formData.serviceRequested,
        estimatedGallons: formData.estimatedGallons,
        message: formData.message || undefined,
        submittedAt: new Date().toLocaleString()
      };

      setSubmittedData(generatedLead);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      companyName: "",
      email: "",
      phone: "",
      serviceRequested: "Diesel Premium Fleet Accounts",
      fleetSize: "1-5",
      estimatedGallons: "100-500 gal/mo",
      message: "",
    });
    setIsSuccess(false);
    setSubmittedData(null);
    onClose();
  };

  const isFuelService = formData.serviceRequested.toLowerCase().includes("fleet") || 
                        formData.serviceRequested.toLowerCase().includes("diesel") || 
                        formData.serviceRequested.toLowerCase().includes("gas");

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white text-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative z-10"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white p-5 pr-12 flex items-center justify-between border-b border-brand-teal/20">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-yellow font-mono tracking-widest block">
                Official Lead Action Panel
              </span>
              <h3 className="text-xl font-display font-extrabold tracking-tight mt-0.5">
                {isSuccess ? "Quote Form Submitted!" : "Get Littleton Commercial Pricing"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[80vh]">
            {isSuccess && submittedData ? (
              /* High-Converting Success State: Renders as a structured B2B dispatch voucher/ticket */
              <div className="space-y-6 text-center py-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Request Staged Successfully!</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    A MyMart commercial account specialist will review your parameters and call you at <strong className="text-slate-800 font-semibold">{submittedData.phone}</strong> within 15 minutes.
                  </p>
                </div>

                {/* Professional formal lead confirmation voucher details */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 text-left text-xs space-y-3 font-mono">
                  <div className="border-b border-slate-200 pb-2 flex justify-between">
                    <span className="text-slate-500">REF TRANSACTION:</span>
                    <span className="font-bold text-slate-900">{submittedData.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">CLIENT:</span>
                    <span className="font-bold text-slate-900">{submittedData.name} {submittedData.companyName ? `(${submittedData.companyName})` : ""}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">REQUEST TYPE:</span>
                    <span className="font-bold text-brand-teal text-right uppercase">{submittedData.serviceRequested}</span>
                  </div>
                  {isFuelService && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">ESTIMATED GALLONS:</span>
                      <span className="font-bold text-slate-900">{submittedData.estimatedGallons || "N/A"}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-500">TIMESTAMP LOGGED:</span>
                    <span className="font-bold text-slate-900">{submittedData.submittedAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">INBOUND DISPATCH:</span>
                    <span className="text-emerald-700 font-bold">15-MIN CALL CALLBACK VERIFIED ORIGINAL</span>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <a
                    href="tel:(303)933-0093"
                    className="flex-1 bg-brand-teal hover:bg-brand-cyan text-white font-bold py-3.5 rounded-lg text-xs tracking-wider uppercase flex items-center justify-center gap-1.5"
                  >
                    <Phone className="h-4 w-4" />
                    Speed Dial Agent
                  </a>
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-lg text-xs uppercase"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* Active Form State with smart inputs */
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Visual confidence anchor */}
                <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 text-xs text-emerald-800 flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span>
                    Get custom contract quotes, custom fuels profiles, and wholesale convenience store rates. Zero obligation setup.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="E.g. Scott S."
                      className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-medium py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                      Business / Fleet Company
                    </label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="Optional"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-medium py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(303) 933-0093"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-medium py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-medium py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                    Service Program Requested
                  </label>
                  <select
                    value={formData.serviceRequested}
                    onChange={(e) => setFormData({ ...formData, serviceRequested: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-semibold py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                  >
                    <option value="Diesel Premium Fleet Accounts">Premium High-Flow Diesel Program</option>
                    <option value="Gasoline Fleet Fuel Accounts">Regular Unleaded Gas Corporate Cards</option>
                    <option value="Bulk Snacks & Beverages Pre-Orders">Bulk Snacks / Soft Drinks Pre-Orders</option>
                    <option value="Propane Exchange Utility Program">Propane Refill & Exchange Account</option>
                    <option value="General Local Inquiries">General Cooperative Littleton Services</option>
                  </select>
                </div>

                {isFuelService && (
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 font-mono">
                        Estimated Fleet Size
                      </label>
                      <select
                        value={formData.fleetSize}
                        onChange={(e) => setFormData({ ...formData, fleetSize: e.target.value })}
                        className="w-full bg-white border border-slate-200 text-slate-950 font-semibold py-2 px-2.5 rounded-lg text-xs"
                      >
                        <option value="1-5">1-5 work vehicles</option>
                        <option value="6-15">6-15 commercial vans</option>
                        <option value="16-40">16-40 delivery trucks</option>
                        <option value="41+">41+ enterprise haulers</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1 font-mono">
                        Usage Per Month
                      </label>
                      <select
                        value={formData.estimatedGallons}
                        onChange={(e) => setFormData({ ...formData, estimatedGallons: e.target.value })}
                        className="w-full bg-white border border-slate-200 text-slate-950 font-semibold py-2 px-2.5 rounded-lg text-xs"
                      >
                        <option value="100-500 gal/mo">100 - 500 gallons</option>
                        <option value="501-1500 gal/mo">501 - 1,500 gallons</option>
                        <option value="1501-5000 gal/mo">1,501 - 5,000 gallons</option>
                        <option value="5000+ gal/mo">Over 5,000 gallons</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                    Special Requirements / Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide specific notes setup request (pricing requests, product lines, air vaces, or custom invoice formats)..."
                    className="w-full bg-slate-50 border border-slate-200 text-slate-950 font-medium py-2.5 px-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-teal"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-teal hover:bg-brand-cyan text-white font-display font-black text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg border-b-4 border-brand-cyan/80 cursor-pointer active:translate-y-[1px] active:border-b-2 hover:-translate-y-[1px] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{isSubmitting ? "Processing Fleet Profile..." : "Submit Littleton Lead Profiler"}</span>
                    <ClipboardCheck className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="text-center">
                  <span className="text-[10px] text-slate-400">
                    🔒 SSL Secured. We comply with PCI DSS standards.
                  </span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
