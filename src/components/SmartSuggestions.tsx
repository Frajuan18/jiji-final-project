import React from "react";
import { Lightbulb, TrendingUp, Image, Type, CheckCircle2, Wifi, Battery, Sparkles, ChevronRight, Zap } from "lucide-react";

export function SmartSuggestions() {
  const brandGreen = "#00b53f";

  const suggestions = [
    {
      icon: TrendingUp,
      title: "Price Optimization",
      description: "Listing is 8% above market average.",
      action: "Lower to 42,000 ETB",
      impact: "High",
      color: "#f59e0b", // Amber
    },
    {
      icon: Type,
      title: "Title Keywords",
      description: 'Add "unlocked" to increase search reach.',
      action: "Update Title",
      impact: "Medium",
      color: "#0ea5e9", // Sky
    },
    {
      icon: Image,
      title: "Visual Appeal",
      description: "Add 3 more photos for 40% more views.",
      action: "Upload Photos",
      impact: "High",
      color: "#8b5cf6", // Violet
    },
  ];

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

      {/* 2. Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pt-14 px-6 pb-12 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Insights</h1>
            <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">Smart Suggestions</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-amber-50 flex items-center justify-center">
             <Lightbulb className="w-6 h-6 text-amber-500" fill="currentColor" />
          </div>
        </div>

        {/* Listing Quality Score Card */}
        <div className="bg-gray-900 rounded-[2.5rem] p-6 text-white relative shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b53f] blur-[70px] opacity-20" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-2">Quality Score</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold tracking-tighter">72</span>
                  <span className="text-xl font-bold text-white/30">/100</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-[#00b53f] uppercase tracking-widest mb-1">Potential Boost</p>
                <p className="text-2xl font-bold text-[#00b53f]">+28%</p>
              </div>
            </div>
            
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-[#00b53f] shadow-[0_0_15px_#00b53f]" style={{ width: '72%' }} />
            </div>
          </div>
        </div>

        {/* Suggestions List */}
        <div className="space-y-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Active Opportunities</p>
          {suggestions.map((item, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md ${item.impact === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                        {item.impact} Impact
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-200 mt-2" />
              </div>
              
              <p className="text-sm font-medium text-gray-500 px-1 leading-relaxed">
                {item.description}
              </p>

              <button className="w-full py-4 rounded-xl bg-gray-50 text-gray-900 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors border border-gray-100">
                {item.action}
              </button>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Active", val: "3", bg: "bg-gray-50" },
            { label: "Applied", val: "12", bg: "bg-emerald-50", color: "text-[#00b53f]" },
            { label: "Avg Boost", val: "+45%", bg: "bg-amber-50", color: "text-amber-600" }
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} p-4 rounded-3xl text-center border border-black/[0.02]`}>
              <p className={`text-lg font-bold ${stat.color || 'text-gray-900'}`}>{stat.val}</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Action Button Section */}
        <div className="pt-4 space-y-6">
          <button 
            className="w-full h-16 rounded-2xl text-white flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-xl shadow-[#00b53f]/20"
            style={{ backgroundColor: brandGreen }}
          >
            <Zap className="w-5 h-5 fill-white stroke-none" />
            Apply All Improvements
          </button>
          
          <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] px-10 leading-relaxed">
            AI updates every 24h based on market performance
          </p>
        </div>

      </div>
    </div>
  );
}