import React from "react";
import { Eye, MessageSquare, ShoppingBag, TrendingUp, Wifi, Battery, ChevronRight, MoreHorizontal, ArrowUpRight } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function SellerDashboard() {
  const brandGreen = "#00b53f";

  const salesData = [
    { day: "Mon", sales: 12 },
    { day: "Tue", sales: 18 },
    { day: "Wed", sales: 8 },
    { day: "Thu", sales: 22 },
    { day: "Fri", sales: 28 },
    { day: "Sat", sales: 35 },
    { day: "Sun", sales: 25 },
  ];

  const stats = [
    { label: "Total Views", value: "2,847", change: "+12%", icon: Eye, color: "#0ea5e9" },
    { label: "Messages", value: "143", change: "+8%", icon: MessageSquare, color: "#8b5cf6" },
    { label: "Sales", value: "67", change: "+15%", icon: ShoppingBag, color: brandGreen },
    { label: "Revenue", value: "1.2M", change: "+23%", icon: TrendingUp, color: "#f59e0b" },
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
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Insights</h1>
            <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">Performance Dashboard</p>
          </div>
          <button className="h-10 w-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-sm">
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100 relative overflow-hidden active:scale-95 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <div className="flex items-center gap-0.5 text-[#00b53f] font-bold text-[10px] bg-[#00b53f]/10 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Sales Trend Chart (Dark Card) */}
        <div className="bg-gray-900 rounded-[2.5rem] p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b53f] blur-[80px] opacity-20" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-lg font-bold text-white">Weekly Sales</h2>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em]">Last 7 Trading Days</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white tracking-tighter">148</p>
                <p className="text-[10px] font-bold text-[#00b53f] uppercase">+18% Growth</p>
              </div>
            </div>

            <div className="h-44 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke={brandGreen}
                    strokeWidth={4}
                    dot={false}
                    activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
                  />
                  <Tooltip
                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white px-3 py-2 rounded-xl shadow-xl border border-gray-100">
                            <p className="text-xs font-bold text-gray-900">{payload[0].value} Sales</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-between mt-4 px-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className="text-[10px] font-bold text-white/20">{d}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Active Listings Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Active Inventory</h2>
            <button className="text-[11px] font-bold text-[#00b53f] uppercase tracking-widest">Manage All</button>
          </div>
          
          <div className="space-y-3">
            {[
              { name: "iPhone 13 Pro", views: "234", msg: "12", status: "Active" },
              { name: "Samsung TV 55\"", views: "187", msg: "8", status: "Active" },
              { name: "Dell Latitude", views: "156", msg: "15", status: "Pending" },
            ].map((listing, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-4 flex items-center justify-between border border-gray-100 shadow-sm active:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                     <ShoppingBag className="w-5 h-5 text-gray-300" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 mb-1">{listing.name}</p>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                        <Eye className="w-3 h-3" /> {listing.views}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                        <MessageSquare className="w-3 h-3" /> {listing.msg}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider ${
                  listing.status === "Active" ? "bg-emerald-50 text-[#00b53f]" : "bg-amber-50 text-amber-600"
                }`}>
                  {listing.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Action Button (Scrollable) */}
        <div className="pt-4">
          <button 
            className="w-full h-16 rounded-2xl text-white flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-xl shadow-[#00b53f]/20"
            style={{ backgroundColor: brandGreen }}
          >
            Create New Listing
            <span className="text-xl ml-1">+</span>
          </button>
        </div>

      </div>
    </div>
  );
}