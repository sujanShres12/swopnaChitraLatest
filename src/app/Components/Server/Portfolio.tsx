"use client";
import React, { useState } from "react";
import PortfolioClient from "../Client/PortfolioClient";

const Portfolio: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-bold block mb-4">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl font-black">
              Project <span className="text-[#c9a84c]">Showcase</span>
            </h2>
          </div>

          <PortfolioClient value={true} />
        </div>

        <PortfolioClient value={false} />

        <div className="mt-16 text-center">
          <button className="border-2 border-white/10 text-white px-10 py-4 rounded font-black text-xs uppercase tracking-widest hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
            Load More Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
