import React from "react";
import { Camera, CheckCircle2, IdCard, Shield, Lock, ChevronRight, Wifi, Battery, Smartphone, Sparkles } from "lucide-react";

export function IdentityVerification() {
  const brandGreen = "#00b53f";

  return (
    <div className="bg-[#fcfcfd] h-full flex flex-col relative overflow-hidden" 
         style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui' }}>
      
      {/* 1. iOS Status Bar (Fixed at top) */}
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

      {/* 2. Main Scrollable Container */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        
        {/* Header & Progress Section */}
        <div className="pt-14 px-6 pb-6 bg-white">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Verification</h1>
              <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest mt-1">Step 2 of 3</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-[#00b53f]/10 flex items-center justify-center">
               <Shield className="w-6 h-6 text-[#00b53f]" />
            </div>
          </div>

          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#00b53f] transition-all duration-1000" style={{ width: '66%' }} />
          </div>
        </div>

        {/* Scrollable Components Area */}
        <div className="px-6 py-4 space-y-6 pb-12">
          
          {/* National ID Input Group */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Identity Document</p>
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gray-50 rounded-2xl">
                  <IdCard className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">National ID</h2>
                  <p className="text-xs font-medium text-gray-400">Official Ethiopian ID / Passport</p>
                </div>
              </div>
              
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Enter ID Number"
                  className="w-full h-16 bg-gray-50 border-none rounded-2xl px-5 text-lg font-semibold focus:ring-2 focus:ring-[#00b53f]/20 transition-all outline-none placeholder:text-gray-300"
                />
              </div>
              
              <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-gray-400 px-1">
                <Lock className="w-3.5 h-3.5 text-[#00b53f]" />
                <span>AES-256 Encrypted Connection</span>
              </div>
            </div>
          </div>

          {/* Biometric Preview Card */}
          <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative shadow-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b53f] blur-[80px] opacity-20" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <Camera className="w-8 h-8 text-[#00b53f]" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Face Recognition</h3>
              <p className="text-white/50 text-sm mt-2 font-medium leading-relaxed">
                We'll use a 3D scan to confirm the ID belongs to you.
              </p>
              <div className="mt-8 w-full grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-sm font-bold">Good Light</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">Recommended</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <p className="text-sm font-bold">No Glasses</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">Required</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="bg-white border border-gray-100 rounded-[2rem] p-5 flex items-center gap-4 shadow-sm">
             <div className="h-12 w-12 bg-[#00b53f]/10 rounded-2xl flex items-center justify-center">
               <Sparkles className="w-6 h-6 text-[#00b53f]" fill="#00b53f" />
             </div>
             <div>
               <p className="text-sm font-bold text-gray-900">Verified Seller Badge</p>
               <p className="text-xs font-medium text-gray-400">Boosts listing visibility by 300%</p>
             </div>
          </div>

          {/* 3. Integrated Action Section (Now Scrollable) */}
          <div className="pt-4 space-y-6">
            <button 
              className="w-full h-16 rounded-2xl text-white flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-xl shadow-[#00b53f]/20"
              style={{ backgroundColor: brandGreen }}
            >
              Continue to Scan
              <ChevronRight className="w-5 h-5 stroke-[2.5px]" />
            </button>
            
            <p className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-widest px-8 leading-relaxed">
              Your data is processed according to Ethiopian Data Privacy Laws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}