"use client";

import { useState } from "react";
import { PORTFOLIO_ITEMS } from "@/app/file/constants";
import { Camera, Film, Maximize2, Megaphone, Music } from "lucide-react";

export default function PortfolioClient({ value }: { value: boolean }) {
  const [filter, setFilter] = useState<
    "all" | "film" | "music" | "ads" | "photo"
  >("all");

  const filteredItems =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);
  const categories = [
    { name: "All Work", id: "all" },
    { name: "Films", id: "film" },
    { name: "Music Videos", id: "music" },
    { name: "Commercials", id: "ads" },
    { name: "Photography", id: "photo" },
  ];
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Film":
        return <Film size={32} className="text-[#c9a84c]/20" />;
      case "Music":
        return <Music size={32} className="text-[#c9a84c]/20" />;
      case "Megaphone":
        return <Megaphone size={32} className="text-[#c9a84c]/20" />;
      case "Camera":
        return <Camera size={32} className="text-[#c9a84c]/20" />;
      default:
        return null;
    }
  };
  if (value)
    return (
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id as any)}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              filter === cat.id
                ? "bg-[#c9a84c] text-black"
                : "bg-white/5 text-gray-500 hover:bg-white/10 border border-white/5"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    );
  else
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="aspect-[4/3] bg-[#161616] rounded-xl overflow-hidden relative group cursor-pointer border border-white/5 transition-transform duration-500 hover:scale-[1.02]"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#111] to-[#1a1a1a]">
              {getIcon(item.icon)}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
              <Maximize2
                size={24}
                className="text-[#c9a84c] mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              />
              <h4 className="font-bold text-sm text-white mb-2">
                {item.title}
              </h4>
              <span className="text-[10px] text-[#c9a84c] uppercase tracking-widest font-black">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
}
