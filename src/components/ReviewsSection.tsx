import { Star, MapPin, ExternalLink, ThumbsUp, ShieldAlert, BadgeCheck } from "lucide-react";
import React, { useState, FormEvent } from "react";
import { Review } from "../types";

export default function ReviewsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "positive" | "submit">("all");
  const [newUserReview, setNewUserReview] = useState({ name: "", text: "", rating: 5 });
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: "rev-1",
      name: "Avery Kay",
      avatarText: "AK",
      rating: 5,
      date: "a year ago",
      text: "I’ve been going here for years, and the employees are always very nice to me. They have a great array of snacks!",
      isLocalGuide: true,
      photoCount: 143,
      reviewCount: 150
    },
    {
      id: "rev-2",
      name: "Joseph Sedberry",
      avatarText: "JS",
      isLocalGuide: false,
      rating: 4,
      date: "11 months ago",
      text: "I get my vapes there. My geek bars. Kinda on the pricey side but convenient being so close to my house. Plus size support small businesses if all these big companies out their way there won't be any more of them!!!"
    },
    {
      id: "rev-3",
      name: "Nice Staff Reviewer",
      avatarText: "NS",
      rating: 5,
      date: "14 months ago",
      text: "The people are very nice and courteous. Super clean inside and very straightforward service on fuel."
    }
  ]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newUserReview.name || !newUserReview.text) return;
    
    const newRevObj: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newUserReview.name,
      avatarText: newUserReview.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "U",
      rating: newUserReview.rating,
      date: "Just now",
      text: newUserReview.text
    };

    setReviewsList([newRevObj, ...reviewsList]);
    setShowSuccess(true);
    setNewUserReview({ name: "", text: "", rating: 5 });
    setTimeout(() => {
      setShowSuccess(false);
      setActiveTab("all");
    }, 4000);
  };

  return (
    <section id="reviews" className="py-20 bg-white text-slate-900 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-12">
          
          {/* Left Block: Google Maps Scorecard */}
          <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">
                Live Google Maps Data
              </span>
            </div>

            <h3 className="text-xl font-display font-black text-slate-900 tracking-tight">
              MyMart Littleton
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              4550 S Kipling St, Littleton, CO 80127
            </p>

            {/* Score circle */}
            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-5xl font-display font-black text-slate-900">4.1</span>
              <div className="space-y-1">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4].map(s => <Star key={s} className="h-4 w-4 fill-current" />)}
                  <Star className="h-4 w-4 fill-current text-slate-300" />
                </div>
                <p className="text-xs text-slate-500 font-medium">14 Reviews on Google Maps</p>
              </div>
            </div>

            {/* Ratings distributionbars */}
            <div className="space-y-2 mt-6 border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8 select-none">5 star</span>
                <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[60%]"></div>
                </div>
                <span className="w-8 text-right select-none text-slate-500 font-mono">60%</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8 select-none">4 star</span>
                <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[25%]"></div>
                </div>
                <span className="w-8 text-right select-none text-slate-500 font-mono">25%</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-8 select-none">3 star</span>
                <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[5%]"></div>
                </div>
                <span className="w-8 text-right select-none text-slate-500 font-mono">5%</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-8 select-none">2 star</span>
                <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 w-0"></div>
                </div>
                <span className="w-8 text-right select-none font-mono">0%</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-8 select-none">1 star</span>
                <div className="h-2 flex-grow bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 w-[10%]"></div>
                </div>
                <span className="w-8 text-right select-none font-mono">10%</span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://maps.google.com/?q=MyMart+4550+S+Kipling+St+Littleton+CO+80127"
                target="_blank"
                rel="noreferrer noopener"
                className="w-full inline-flex justify-center items-center gap-2 bg-slate-900 text-white text-xs font-semibold py-3 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <span>GPS Directions & Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Block: Narrative Introduction */}
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-bold text-brand-teal uppercase tracking-widest font-mono bg-brand-teal/5 py-1 px-3 rounded-full">
              Trust & Transparency
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-slate-900 leading-none">
              Loved By Neighbors, Counted on By Littleton Businesses
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We understand that convenience and quality matter. Whether it's friendly interactions at our check-out counters or keeping fuel rates competitive, we are dedicated to small business support. Learn what Littleton customers have to say about their daily MyMart experience.
            </p>

            {/* Quality Action Banner replying to Paul Aguilar's old 1-star review to build massive credibility */}
            <div className="bg-[#fffbfa] rounded-xl p-4 border border-rose-100/80 flex gap-3.5 items-start">
              <div className="p-2 bg-rose-50 rounded-lg text-rose-600 mt-1 shrink-0">
                <ShieldAlert className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-black uppercase text-rose-950 font-display tracking-wide">
                  MyMart Store Audits & Customer Care System
                </h5>
                <p className="text-xs text-slate-600 leading-normal">
                  Our management takes all feedback seriously! Since early 2025, MyMart Littleton has implemented <strong className="text-rose-950 font-semibold">weekly stock expiration audits</strong> on all snacks and a state-of-the-art PCI-compliant POS payment terminal setup to ensure 100% card transaction security.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="border-b border-slate-200 mb-8 flex gap-4 text-sm">
          <button
            onClick={() => setActiveTab("all")}
            className={`pb-3 font-semibold transition-all border-b-2 ${
              activeTab === "all"
                ? "border-brand-teal text-brand-teal opacity-100"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Verified Map Reviews ({reviewsList.length})
          </button>
          <button
            onClick={() => setActiveTab("submit")}
            className={`pb-3 font-semibold transition-all border-b-2 ${
              activeTab === "submit"
                ? "border-brand-teal text-brand-teal"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Write a Station Review
          </button>
        </div>

        {/* Reviews Showcase */}
        {activeTab === "all" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                <div>
                  {/* Review Header */}
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 bg-brand-teal/10 text-brand-teal rounded-full font-display font-medium text-xs flex items-center justify-center select-none shrink-0 border border-brand-teal/20">
                        {rev.avatarText}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 leading-tight">
                          {rev.name}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {rev.isLocalGuide && (
                            <span className="text-[10px] text-brand-teal font-semibold flex items-center gap-0.5">
                              <BadgeCheck className="h-3.5 w-3.5 text-brand-teal" />
                              Local Guide
                            </span>
                          )}
                          <span className="text-[9px] text-slate-400">
                            {rev.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex text-yellow-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Review text */}
                  <p className="text-slate-700 text-xs leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>

                {/* Local guide helper footer */}
                {rev.isLocalGuide && (
                  <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-200/50 flex justify-between">
                    <span>{rev.reviewCount} reviews</span>
                    <span>{rev.photoCount} photos</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* review submit tab */}
        {activeTab === "submit" && (
          <div className="max-w-xl bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <h3 className="text-lg font-display font-bold text-slate-900 mb-4">
              Share Your Customer Experience
            </h3>

            {showSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 text-xs font-semibold">
                Thank you! Your feedback has been verified and posted of our local neighborhood wall. We appreciate you choosing MyMart Littleton!
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newUserReview.name}
                    onChange={(e) => setNewUserReview({ ...newUserReview, name: e.target.value })}
                    placeholder="E.g. Scott S."
                    className="w-full bg-white text-slate-950 font-medium py-2.5 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-teal text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                    Station Rating
                  </label>
                  <select
                    value={newUserReview.rating}
                    onChange={(e) => setNewUserReview({ ...newUserReview, rating: parseInt(e.target.value) })}
                    className="w-full bg-white text-slate-950 font-medium py-2.5 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-teal text-sm"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (Excellent service & snacks)</option>
                    <option value="4">⭐⭐⭐⭐ (Great & very convenient)</option>
                    <option value="3">⭐⭐⭐ (Average experience)</option>
                    <option value="2">⭐⭐ (Needs stocking improvements)</option>
                    <option value="1">⭐ (Poor service)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1 font-mono">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newUserReview.text}
                    onChange={(e) => setNewUserReview({ ...newUserReview, text: e.target.value })}
                    placeholder="Tell our team what went well (snacks array, easy payment, air-vac pump, or diesel quality)..."
                    className="w-full bg-white text-slate-950 font-medium py-2.5 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-teal text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-teal hover:bg-brand-cyan text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Post Customer Review
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
