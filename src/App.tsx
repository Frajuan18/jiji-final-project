import { IdentityVerification } from "./components/IdentityVerification";
import { ProductDetail } from "./components/ProductDetail";
import { PriceInsight } from "./components/PriceInsight";
import { OfferScreen } from "./components/OfferScreen";
import { HomeDashboard } from "./components/HomeDashboard";
import { FilterScreen } from "./components/FilterScreen";
import { SellerDashboard } from "./components/SellerDashboard";
import { SmartSuggestions } from "./components/SmartSuggestions";




export default function App() {
  const screens = [
    { title: "Identity Verification", component: <IdentityVerification />, category: "Trust & Safety", color: "from-blue-500 to-cyan-400" },
    { title: "Verified Seller", component: <ProductDetail />, category: "Trust & Safety", color: "from-blue-500 to-cyan-400" },
    { title: "Price Insight", component: <PriceInsight />, category: "Smart Pricing", color: "from-purple-500 to-pink-500" },
    { title: "Make an Offer", component: <OfferScreen />, category: "Smart Pricing", color: "from-purple-500 to-pink-500" },
    { title: "Personalized Home", component: <HomeDashboard />, category: "Discovery", color: "from-amber-400 to-orange-500" },
    { title: "Advanced Filters", component: <FilterScreen />, category: "Discovery", color: "from-amber-400 to-orange-500" },
    { title: "Seller Performance", component: <SellerDashboard />, category: "Seller Analytics", color: "from-emerald-400 to-teal-600" },
    { title: "Smart Suggestions", component: <SmartSuggestions />, category: "Seller Analytics", color: "from-emerald-400 to-teal-600" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-indigo-500/40 pb-20">
      {/* Animated Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-indigo-900/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-900/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-8 pt-24">
        {/* Hero Header */}
        <header className="text-center mb-32">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 border border-white/10 bg-white/5 rounded-full backdrop-blur-md">
            <span className="relative flex h-2 w-2 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.4em] text-slate-300 uppercase">Live Preview Mode</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white mb-8">
            Ji<span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-green-500">ji</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed italic">
            "Redefining the digital marketplace for the Horn of Africa."
          </p>
        </header>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-32">
          {screens.map((screen, idx) => (
            <div key={idx} className="group flex flex-col items-center">
              
              {/* Jumbo Device Frame with Floating Animation */}
              <div className="relative animate-float" style={{ animationDelay: `${idx * 0.2}s` }}>
                
                {/* Background Shadow Glow */}
                <div className={`absolute -inset-10 bg-gradient-to-tr ${screen.color} rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-1000`}></div>
                
                {/* Hardware Chassis */}
                <div className="relative w-[380px] bg-[#1a1a1a] rounded-[3.8rem] p-4 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-white/10">
                  
                  {/* Side Buttons */}
                  <div className="absolute -left-[2px] top-32 w-[3px] h-12 bg-white/10 rounded-l-md border-y border-l border-white/5"></div>
                  <div className="absolute -right-[2px] top-40 w-[3px] h-20 bg-white/10 rounded-r-md border-y border-r border-white/5"></div>

                  {/* Screen Content Area */}
                  <div className="bg-white rounded-[2.8rem] overflow-hidden h-[780px] relative">
                    
                    {/* Glass Reflection Overlay */}
                    <div className="absolute inset-0 pointer-events-none z-20 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-50"></div>
                    
                    {/* Notch / Dynamic Island */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full z-30 flex items-center justify-center">
                       <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
                    </div>

                    <div className="h-full overflow-y-auto no-scrollbar pt-2">
                      {screen.component}
                    </div>
                  </div>
                </div>
              </div>

              {/* Title Card Below Phone */}
              <div className="mt-12 text-center max-w-[300px]">
                <span className={`text-[10px] font-black uppercase tracking-[0.3em] bg-gradient-to-r ${screen.color} bg-clip-text text-transparent`}>
                  {screen.category}
                </span>
                <h3 className="mt-2 text-3xl font-bold text-white tracking-tight">
                  {screen.title}
                </h3>
                <div className="mt-4 h-1 w-12 bg-white/10 mx-auto rounded-full group-hover:w-24 group-hover:bg-indigo-500 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}