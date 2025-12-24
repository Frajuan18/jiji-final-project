import React from "react";
import { MapPin, Search, BadgeCheck, ChevronRight, Wifi, Battery, Bell, Filter, Smartphone, Laptop, Bike, Sofa } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function HomeDashboard() {
  const brandGreen = "#00b53f";
  
  const products = [
    { name: "iPhone 13", price: "45,000", icon: <Smartphone className="w-8 h-8 text-gray-400" /> },
    { name: "Laptop Dell", price: "38,500", icon: <Laptop className="w-8 h-8 text-gray-400" /> },
    { name: "Sofa Set", price: "22,000", icon: <Sofa className="w-8 h-8 text-gray-400" /> },
    { name: "Bicycle", price: "8,500", icon: <Bike className="w-8 h-8 text-gray-400" /> },
  ];

  const sellers = [
    { name: "Abebe M.", sales: "127", initial: "AM", dist: "0.8 km" },
    { name: "Sara T.", sales: "89", initial: "ST", dist: "1.2 km" },
    { name: "Dawit K.", sales: "156", initial: "DK", dist: "2.4 km" },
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
      <div className="flex-1 overflow-y-auto no-scrollbar pt-14 pb-12">
        
        {/* Header & Profile */}
        <div className="px-6 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 ring-2 ring-gray-100">
              <AvatarFallback className="bg-gray-900 text-white font-bold">YM</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Good Morning</p>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">Yohannes M.</h1>
            </div>
          </div>
          <button className="h-12 w-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm relative">
            <Bell className="w-5 h-5 text-gray-900" />
            <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
        </div>

        {/* Search & Location Block */}
        <div className="px-6 mb-8 space-y-4">
          <div className="relative group">
            {/* Search Icon - Darker Gray */}
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#00b53f] transition-colors" />
            <input 
              type="text"
              placeholder="Search products or sellers..."
             
              className="w-full h-14 bg-white border border-gray-100 rounded-2xl pl-12 pr-4 text-sm font-semibold text-gray-800 placeholder:text-gray-500 shadow-sm focus:ring-2 focus:ring-[#00b53f]/10 outline-none transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
              <Filter className="w-4 h-4 text-gray-500" />
            </div>
          </div>

          <button className="flex items-center gap-2 px-1">
            <div className="h-5 w-5 rounded-full bg-[#00b53f]/10 flex items-center justify-center">
              <MapPin className="w-3 h-3 text-[#00b53f]" />
            </div>
            <span className="text-[12px] font-bold text-gray-900">Bole, Addis Ababa</span>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        </div>

        {/* Recommended Grid */}
        <div className="px-6 mb-10">
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Recommended</h2>
            <button className="text-[11px] font-bold text-[#00b53f] uppercase tracking-widest">View All</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.map((product, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 active:scale-[0.97] transition-all">
                <div className="aspect-square bg-gray-50 rounded-[1.5rem] flex items-center justify-center mb-4">
                  {product.icon}
                </div>
                <div className="px-1">
                  <p className="text-sm font-bold text-gray-900 mb-1">{product.name}</p>
                  <p className="text-base font-bold text-[#00b53f]">{product.price} <span className="text-[10px] text-gray-400 uppercase tracking-tighter">ETB</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Sellers */}
        <div className="px-6">
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Verified Sellers</h2>
            <button className="text-[11px] font-bold text-[#00b53f] uppercase tracking-widest">See More</button>
          </div>
          <div className="space-y-3">
            {sellers.map((seller, idx) => (
              <div key={idx} className="bg-white rounded-[1.5rem] p-4 flex items-center gap-4 border border-gray-100 shadow-sm active:bg-gray-50 transition-colors">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-gray-900 text-white font-bold text-xs">{seller.initial}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-gray-900">{seller.name}</p>
                    <BadgeCheck className="w-4 h-4 text-[#00b53f] fill-[#00b53f] stroke-white" />
                  </div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-tight mt-0.5">
                    {seller.sales} Successful Deals
                  </p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-bold text-gray-400 uppercase">{seller.dist}</p>
                   <ChevronRight className="w-4 h-4 text-gray-200 ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Tab Bar */}
      <div className="bg-white/80 backdrop-blur-xl border-t border-gray-100 px-10 py-5 flex items-center justify-between">
        <div className="flex flex-col items-center gap-1">
          <div className="h-1.5 w-1.5 rounded-full bg-[#00b53f] mb-1" />
          <div className="h-6 w-6 rounded-lg bg-[#00b53f]/10 flex items-center justify-center">
            <div className="h-2 w-2 bg-[#00b53f] rounded-sm" />
          </div>
        </div>
        <Search className="w-6 h-6 text-gray-300" />
        <div className="h-12 w-12 bg-[#00b53f] rounded-2xl flex items-center justify-center shadow-lg shadow-[#00b53f]/30 -mt-10 border-4 border-[#fcfcfd]">
           <span className="text-white text-2xl font-bold">+</span>
        </div>
        <Bell className="w-6 h-6 text-gray-300" />
        <Avatar className="w-6 h-6 grayscale">
          <AvatarFallback className="text-[8px] font-bold">YM</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}