import React from "react";
import { BadgeCheck, ShieldCheck, Star, Heart, Share2, MessageCircle, ArrowLeft, MapPin, CheckCircle2, Smartphone, Wifi, Battery, HardDrive, ChevronRight, Clock, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function ProductDetail() {
  const [isLiked, setIsLiked] = React.useState(false);
  const brandGreen = "#00b53f";

  return (
    <div className="bg-[#fcfcfd] h-full flex flex-col relative overflow-y-auto no-scrollbar" 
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

      {/* 2. Navigation Header */}
      <div className="pt-12 px-6 pb-4 flex items-center justify-between">
        <button className="h-10 w-10 flex items-center justify-start active:opacity-40 transition-opacity">
          <ArrowLeft className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-100 active:scale-90 transition-all"
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} strokeWidth={2} />
          </button>
          <button className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-100 active:scale-90 transition-all">
            <Share2 className="w-5 h-5 text-gray-900" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* 3. Main Content */}
      <div className="px-6 space-y-8 pb-16">
        
        {/* Product Image */}
        <div className="relative h-[320px] bg-[#f2f2f7] rounded-[2.5rem] overflow-hidden shadow-inner flex items-center justify-center">
          <Smartphone className="w-40 h-40 text-gray-300 drop-shadow-xl" strokeWidth={1} />
          <div className="absolute top-6 left-6 px-3 py-1 bg-white/90 backdrop-blur rounded-full border border-white shadow-sm flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#00b53f] fill-[#00b53f]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Like New</span>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i === 1 ? 'w-6 bg-gray-900' : 'w-1.5 bg-gray-400/30'}`} />
            ))}
          </div>
        </div>

        {/* Title & Price Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight leading-tight">iPhone 13 Pro 256GB</h1>
          <div className="flex items-baseline gap-2">
            <p className="text-4xl font-bold text-gray-900 tracking-tight">45,000 <span className="text-lg font-medium text-gray-400 tracking-normal uppercase">ETB</span></p>
            <span className="text-xs font-semibold text-[#00b53f] uppercase tracking-wider">Verified Listing</span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#00b53f]/10 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-[#00b53f]" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">127</p>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Saved</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">23</p>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Successful</p>
            </div>
          </div>
        </div>

        {/* Seller Profile */}
        <div className="bg-gray-900 rounded-[2.5rem] p-7 text-white relative shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b53f] blur-[70px] opacity-20" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-14 h-14 ring-2 ring-white/10">
                  <AvatarFallback className="bg-[#00b53f] text-white font-bold text-lg">AM</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-semibold">Abebe Mulugeta</h3>
                    <BadgeCheck className="w-5 h-5 text-[#00b53f] fill-[#00b53f] stroke-gray-900" />
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5 opacity-60">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium">4.9 • 142 Reviews</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 opacity-30" />
            </div>
            <div className="bg-white/10 rounded-2xl p-4 flex items-center gap-4 border border-white/5">
              <ShieldCheck className="w-6 h-6 text-[#00b53f]" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest">Verified Merchant</p>
                <p className="text-[10px] opacity-50 font-medium uppercase mt-0.5">ID & Biometric Confirmed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Battery", val: "98% Health" },
            { label: "Storage", val: "256GB" },
            { label: "Condition", val: "Pristine" },
            { label: "Warranty", val: "3 Months" }
          ].map((spec, i) => (
            <div key={i} className="bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{spec.label}</p>
              <p className="text-sm font-semibold text-gray-900">{spec.val}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Description</h4>
          <div className="bg-white rounded-[1.5rem] p-6 border border-gray-100 shadow-sm">
            <p className="text-gray-600 text-[15px] leading-relaxed font-medium">
              iPhone 13 Pro in Graphite. Pristine condition with 98% battery health. Comes with original box and accessories.
            </p>
          </div>
        </div>

        {/* Final Actions */}
        <div className="flex gap-4 pt-4 pb-12">
          <button className="h-16 w-16 flex items-center justify-center rounded-2xl bg-gray-100 active:scale-90 transition-all">
            <MessageCircle className="w-7 h-7 text-gray-900" strokeWidth={2} />
          </button>
          <button 
            className="flex-1 h-16 rounded-2xl text-white font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            style={{ backgroundColor: brandGreen, boxShadow: `0 12px 24px -6px ${brandGreen}40` }}
          >
            Buy Now
            <ChevronRight className="w-5 h-5 stroke-[2.5px]" />
          </button>
        </div>
      </div>
    </div>
  );
}