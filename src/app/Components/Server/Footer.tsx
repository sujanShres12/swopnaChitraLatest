import React from "react";
import { Instagram, Youtube, Facebook, Twitter } from "lucide-react";
import FooterClient from "../Client/FooterClient";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="text-xl font-black tracking-widest text-[#c9a84c] mb-8">
              SWOPNA <span className="text-white">CHITRA</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              A creative production house where dreams become visual
              masterpieces. Dedicated to storytelling and cinematic excellence
              since 2010.
            </p>
            <FooterClient value="social" />
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#c9a84c] mb-8">
              Quick Links
            </h4>
            <FooterClient value="header" />
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#c9a84c] mb-8">
              Services
            </h4>
            <FooterClient value="service" />
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#c9a84c] mb-8">
              Newsletter
            </h4>
            <p className="text-gray-500 text-xs mb-6">
              Stay updated with our latest projects and insights.
            </p>
            <FooterClient value="input" />
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © 2024 <span className="text-[#c9a84c]">Swopna Chitra</span>. All
            rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Crafted with <span className="text-[#c9a84c]">♥</span> for Cinema
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
