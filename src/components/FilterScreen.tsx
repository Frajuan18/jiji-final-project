import React from "react";
import { MapPin, Filter, X, Wifi, Battery, ChevronRight, BadgeCheck, RotateCcw } from "lucide-react";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";

export function FilterScreen() {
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

      {/* 2. Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pt-14 px-6 pb-12 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Filters</h1>
            <p className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">Refine Search</p>
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 rounded-full active:scale-95 transition-all">
             <RotateCcw className="w-3.5 h-3.5 text-gray-600" />
             <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">Reset</span>
          </button>
        </div>

        {/* Verified Sellers Toggle (Premium Card) */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#00b53f] blur-[50px] opacity-10" />
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-[#00b53f]/10 flex items-center justify-center">
                <BadgeCheck className="w-6 h-6 text-[#00b53f]" fill="#00b53f" stroke="white" />
              </div>
              <div>
                <Label className="text-sm font-bold text-gray-900">Verified Sellers Only</Label>
                <p className="text-[11px] font-medium text-gray-400 mt-0.5">Show only ID-verified users</p>
              </div>
            </div>
            <Switch defaultChecked className="data-[state=checked]:bg-[#00b53f]" />
          </div>
        </div>

        {/* Location Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <MapPin className="w-4 h-4 text-[#00b53f]" />
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Location & Reach</h2>
          </div>
          
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Region</Label>
                <Select defaultValue="addis">
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-none font-semibold text-gray-800 focus:ring-1 focus:ring-[#00b53f]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="addis">Addis Ababa</SelectItem>
                    <SelectItem value="oromia">Oromia</SelectItem>
                    <SelectItem value="amhara">Amhara</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-gray-400 uppercase ml-1">District</Label>
                <Select defaultValue="bole">
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-none font-semibold text-gray-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bole">Bole</SelectItem>
                    <SelectItem value="yeka">Yeka</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Distance Radius</p>
                <p className="text-lg font-bold text-gray-900 mt-0.5">Within 5 km</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>
        </div>

        {/* Checkbox Groups */}
        <div className="grid grid-cols-2 gap-8 px-1">
          <div className="space-y-4">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Delivery</h2>
            <div className="space-y-4">
              {["Delivery", "Pickup", "Meetup"].map((id) => (
                <div key={id} className="flex items-center space-x-3">
                  <Checkbox id={id} className="w-5 h-5 rounded-md border-gray-200 data-[state=checked]:bg-[#00b53f] data-[state=checked]:border-[#00b53f]" />
                  <Label htmlFor={id} className="text-sm font-semibold text-gray-700">{id}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Condition</h2>
            <div className="space-y-4">
              {["New", "Like New", "Used"].map((id) => (
                <div key={id} className="flex items-center space-x-3">
                  <Checkbox id={id} className="w-5 h-5 rounded-md border-gray-200 data-[state=checked]:bg-[#00b53f] data-[state=checked]:border-[#00b53f]" />
                  <Label htmlFor={id} className="text-sm font-semibold text-gray-700">{id}</Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price Range Section */}
        <div className="space-y-4">
          <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Budget (ETB)</h2>
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="flex-1 space-y-2">
              <Label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Min</Label>
              <div className="h-12 bg-gray-50 rounded-xl flex items-center px-4 font-bold text-gray-900">0</div>
            </div>
            <div className="h-px w-4 bg-gray-200 mt-6" />
            <div className="flex-1 space-y-2">
              <Label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Max</Label>
              <div className="h-12 bg-gray-50 rounded-xl flex items-center px-4 font-bold text-gray-900">100,000</div>
            </div>
          </div>
        </div>

        {/* 3. Integrated Action Button (Scrollable) */}
        <div className="pt-4 space-y-6">
          <button 
            className="w-full h-16 rounded-2xl text-white flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-[0.15em] active:scale-[0.98] transition-all shadow-xl shadow-[#00b53f]/20"
            style={{ backgroundColor: brandGreen }}
          >
            Show 234 Results
            <ChevronRight className="w-5 h-5 stroke-[2.5px]" />
          </button>
          
          <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] px-10 leading-relaxed">
            Filters are saved for your next search
          </p>
        </div>

      </div>
    </div>
  );
}