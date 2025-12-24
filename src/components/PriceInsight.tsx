import React from "react";
import { TrendingDown, MapPin, AlertCircle, Wifi, Battery, ArrowLeft, ChevronRight, Info, BarChart3 } from "lucide-react";

export function PriceInsight() {
  const brandGreen = "#00b53f";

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
        
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Price Insight</h1>
            <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">Market Analysis</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center">
             <BarChart3 className="w-6 h-6 text-gray-900" />
          </div>
        </div>

        {/* Product Comparison Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Current Listing</p>
              <h2 className="text-xl font-bold text-gray-900">Samsung Galaxy S21</h2>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900 tracking-tight">32,000</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ETB Asking</p>
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-amber-500" />
              <p className="text-sm font-semibold text-gray-600">Market Average</p>
            </div>
            <p className="text-lg font-bold text-gray-900">28,500 <span className="text-xs text-gray-400">ETB</span></p>
          </div>

          {/* Warning Banner */}
          <div className="bg-amber-50 rounded-2xl p-4 flex items-start gap-3 border border-amber-100/50">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-900">12% Above Market</p>
              <p className="text-xs font-medium text-amber-700/80 leading-relaxed mt-0.5">
                This listing is slightly higher than similar items in Addis Ababa.
              </p>
            </div>
          </div>
        </div>

        {/* Price Fairness Meter */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Price Fairness</p>
            <Info className="w-3.5 h-3.5 text-gray-300" />
          </div>
          
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
            <div className="relative h-3 w-full bg-gray-100 rounded-full overflow-hidden flex">
              <div className="h-full w-1/3 bg-emerald-500/80" />
              <div className="h-full w-1/3 bg-amber-500/80" />
              <div className="h-full w-1/3 bg-rose-500/80" />
              
              {/* Needle Indicator */}
              <div className="absolute top-0 bottom-0 w-1 bg-gray-900 ring-2 ring-white z-10 transition-all duration-1000 shadow-xl" 
                   style={{ left: "62%" }} />
            </div>
            
            <div className="flex justify-between mt-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Great Deal</span>
              <span className="text-[10px] font-bold text-gray-900 uppercase tracking-tighter">Current Price</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Overpriced</span>
            </div>
          </div>
        </div>

        {/* Similar Listings nearby */}
        <div className="space-y-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Similar Nearby</p>
          <div className="space-y-3">
            {[
              { price: "27,500", area: "Bole", dist: "2.3 km" },
              { price: "28,000", area: "Kirkos", dist: "3.1 km" },
              { price: "29,500", area: "Yeka", dist: "4.5 km" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-gray-900">{item.price} <span className="text-[10px] text-gray-400">ETB</span></p>
                    <p className="text-xs font-medium text-gray-400 mt-0.5">{item.area} • {item.dist} away</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Suggestion Action Button */}
        <div className="pt-4 space-y-6">
          <button 
            className="w-full bg-white border border-gray-100 rounded-[2rem] p-6 shadow-xl shadow-gray-200/50 flex items-center gap-5 active:scale-[0.98] transition-all text-left group"
          >
            <div className="h-12 w-12 rounded-2xl flex items-center justify-center transition-colors" 
                 style={{ backgroundColor: `${brandGreen}10` }}>
              <TrendingDown className="w-6 h-6" style={{ color: brandGreen }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-900 uppercase tracking-tight">Negotiation Tip</p>
              <p className="text-xs font-medium text-gray-500 mt-1 leading-relaxed">
                Aim for <span className="text-gray-900 font-bold">28,000 ETB</span> based on local trends.
              </p>
            </div>
            <div className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </button>
          
          <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] px-10 leading-relaxed">
            Data refreshed 2 mins ago based on Addis Ababa Market
          </p>
        </div>

      </div>
    </div>
  );
}