"use client"
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, TESTIMONIALS } from '@/app/file/constants';

const Services: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-bold block mb-4">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Our <span className="text-[#c9a84c]">Services</span></h2>
          <p className="text-gray-500 max-w-xl mx-auto">End-to-end production services crafted with precision, passion, and cinematic excellence.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((svc, idx) => (
            <div key={idx} className="glass group p-10 rounded-2xl hover:bg-[#c9a84c]/[0.03] transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              
              <div className="w-14 h-14 bg-[#c9a84c]/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#c9a84c]/20 transition-colors">
                {svc.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4">{svc.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">{svc.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {svc.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] bg-white/5 border border-white/5 px-3 py-1 rounded-full text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="flex items-center gap-2 text-[#c9a84c] text-[10px] font-black uppercase tracking-widest hover:gap-4 transition-all">
                Explore More <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-bold block mb-4">Client Stories</span>
            <h2 className="text-3xl font-black">What Our <span className="text-[#c9a84c]">Clients</span> Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi, idx) => (
              <div key={idx} className="glass p-10 rounded-2xl italic text-gray-400 text-sm leading-relaxed relative">
                <div className="text-[#c9a84c] text-3xl mb-4 font-serif">"</div>
                <p className="mb-8">{testi.text}</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-12 h-12 rounded-full border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] font-black text-xs">
                    {testi.initials}
                  </div>
                  <div>
                    <div className="text-white text-xs font-bold uppercase tracking-widest">{testi.name}</div>
                    <div className="text-[10px] text-gray-600 mt-1">{testi.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
