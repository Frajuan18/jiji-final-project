import React, { useState } from "react";
import { TrendingDown, Send, CreditCard, Wifi, Battery, ChevronRight, Smartphone, Sparkles, Percent } from "lucide-react";
import { Slider } from "./ui/slider";

export function OfferScreen() {
  const brandGreen = "#00b53f";
  const listingPrice = 32000;
  const suggestedPrice = 28500;
  const [offerPrice, setOfferPrice] = useState(28000);

  const savings = listingPrice - offerPrice;
  const percentBelow = Math.round((savings / listingPrice) * 100);

  return (
    <div className="bg-[#fcfcfd] h-full flex flex-col relative overflow-hidden" 
         style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui' }}>
      
      {/* 1. iOS Status Bar */}
      <div className="absolute top-2 left-0 right-0 h-6 flex items-center px-8 z-[120] pointer-events-none">
        <span className="text-[15px] font-semibold text-gray-900 tracking-tight">9:41</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5">
          <Wifi className="w-4 h-4 text-gray-900 stroke-[2px]" />
          <div className="relative flex items-center">
             <Battery className="w-6 h-6 text-gray-900 stroke-[1.2px]" />
             <div className="absolute top-[8.5px] left-[3.5px] h-[7px] w-[11px] bg-gray-900 rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* 2. Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pt-14 px-6 pb-12 space-y-8">
        
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Make Offer</h1>
          <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">Negotiation</p>
        </div>

        {/* Product Quick View */}
        <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="h-16 w-16 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-50">
            <Smartphone className="w-8 h-8 text-gray-300" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Samsung Galaxy S21</h2>
            <p className="text-sm font-semibold text-gray-400">Asking {listingPrice.toLocaleString()} ETB</p>
          </div>
        </div>

        {/* Suggested Offer Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#00b53f] blur-[50px] opacity-10" />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00b53f] fill-[#00b53f]" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Smart Suggestion</p>
            </div>
            <p className="text-lg font-bold text-[#00b53f]">{suggestedPrice.toLocaleString()} ETB</p>
          </div>
          <p className="text-xs font-medium text-gray-500 leading-relaxed">
            Based on market analysis, an offer near {suggestedPrice.toLocaleString()} ETB has a <span className="text-gray-900 font-bold">85% acceptance rate</span>.
          </p>
        </div>

        {/* Price Adjustment Section */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your Offer Amount</p>
            <div className="flex items-center justify-center gap-2">
                <span className="text-5xl font-bold text-gray-900 tracking-tighter">{offerPrice.toLocaleString()}</span>
                <span className="text-xl font-bold text-gray-300 mt-2">ETB</span>
            </div>
          </div>

          <div className="px-2">
            <Slider
              value={[offerPrice]}
              onValueChange={(value) => setOfferPrice(value[0])}
              min={20000}
              max={listingPrice}
              step={500}
              className="py-4"
            />
            <div className="flex justify-between mt-2">
              <span className="text-[10px] font-bold text-gray-300 uppercase">20k</span>
              <span className="text-[10px] font-bold text-gray-300 uppercase">Asking {listingPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Offer Insights Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Potential Savings</p>
            <p className="text-lg font-bold text-[#00b53f]">{savings.toLocaleString()} ETB</p>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Below Asking</p>
            <p className="text-lg font-bold text-gray-900">{percentBelow}%</p>
          </div>
        </div>

        {/* 3. Action Buttons (Integrated in scroll) */}
        <div className="pt-4 space-y-4">
          <button 
            className="w-full h-16 rounded-2xl text-white flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-xl shadow-[#00b53f]/20"
            style={{ backgroundColor: brandGreen }}
          >
            <Send className="w-5 h-5 stroke-[2.5px]" />
            Send Offer
          </button>
          
          <button className="w-full h-16 rounded-2xl bg-white border border-gray-100 text-gray-900 flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-sm">
            <CreditCard className="w-5 h-5 text-gray-400" />
            Buy at Full Price
          </button>

          <p className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-widest px-8 leading-relaxed mt-4">
            Offers are valid for 24 hours. Sellers may counter or decline.
          </p>
        </div>

      </div>
    </div>
  );
}