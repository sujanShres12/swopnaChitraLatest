import React from "react";
import { ChevronDown, Film } from "lucide-react";
import HeroClient from "../Client/HeroClient";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Grid & Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0d0d0d] to-[#120e00]">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        ></div>
        <div className="absolute inset-0 bg-radial-at-30-50 from-transparent via-black/40 to-black/80"></div>
      </div>

      {/* Decorative Strip */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-14 bg-[#111] opacity-30 border-l border-white/5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, #111 0px, #111 14px, #000 14px, #000 24px)",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/20 px-4 py-1.5 rounded-full text-[#c9a84c] text-[10px] uppercase tracking-[0.3em] font-bold mb-8">
          <Film size={12} /> Production Excellence Since 2025
        </div>

        <h1 className="text-5xl md:text-8xl font-black leading-tight mb-8">
          Dreams
          <br />
          into <span className="text-[#c9a84c]">Frames</span>
        </h1>

        <p className="max-w-xl text-gray-400 text-lg leading-relaxed mb-10">
          We craft cinematic experiences that captivate, inspire, and leave
          lasting impressions — from award-winning films to global digital
          campaigns.
        </p>

        <div className="flex flex-wrap gap-4">
          {/* <button className="bg-[#c9a84c] text-black px-8 py-4 rounded font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-[#e8c87a] transition-all transform hover:-translate-y-1">
            <Play size={16} fill="currentColor" /> View Our Work
          </button>
          <button className="border-2 border-[#c9a84c] text-[#c9a84c] px-8 py-4 rounded font-black text-xs uppercase tracking-widest hover:bg-[#c9a84c] hover:text-black transition-all transform hover:-translate-y-1">
            Get In Touch
          </button> */}
        </div>

        {/* Stats */}

        <HeroClient />
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-500 animate-bounce cursor-pointer">
          <span>Scroll</span>
          <ChevronDown size={14} className="text-[#c9a84c]" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
