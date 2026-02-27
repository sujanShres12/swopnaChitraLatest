import React from "react";
import { CheckCircle } from "lucide-react";
import { WHY_US } from "@/app/file/constants";

const About: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative group">
            <div className="aspect-[4/5] bg-[#161616] rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 to-transparent">
                <img
                  src={
                    "https://i.ytimg.com/vi/j2XXWdMCRJM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBcMR2f6kbWYQdRzqoK1n3vTPoS8w"
                  }
                />
              </div>
              <div className="text-gray-800 text-9xl font-black opacity-10"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[#c9a84c]/20 rounded-xl pointer-events-none group-hover:scale-110 transition-transform"></div>
            <div className="absolute top-8 -left-6 bg-[#c9a84c] text-black px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest shadow-2xl">
              🎬 Est. 2025
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-bold block mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              A Creative Force in{" "}
              <span className="text-[#c9a84c]">Visual Storytelling</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Swopna Chitra was born from a passion for storytelling and a deep
              love for the art of filmmaking. Over the years, we have grown into
              a full-service production house combining technical expertise with
              creative vision.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              From intimate music videos to large-scale commercial campaigns,
              our team works tirelessly to deliver exceptional results that
              exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                "Award-winning team",
                "State-of-the-art tech",
                "End-to-end production",
                "Global reach",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <CheckCircle size={16} className="text-[#c9a84c]" /> {item}
                </div>
              ))}
            </div>

            <button className="bg-[#c9a84c] text-black px-8 py-4 rounded font-black text-xs uppercase tracking-widest hover:bg-[#e8c87a] transition-all">
              Learn More About Us
            </button>
          </div>
        </div>

        {/* Why Us Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {WHY_US.map((item, idx) => (
            <div
              key={idx}
              className="glass p-8 rounded-xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-lg flex items-center justify-center mx-auto mb-6 text-[#c9a84c] group-hover:bg-[#c9a84c]/20 transition-colors">
                {/* Fixed TypeScript error by adding <any> to React.ReactElement cast to allow size prop in cloneElement */}
                {React.cloneElement(item.icon as React.ReactElement<any>, {
                  size: 24,
                })}
              </div>
              <h4 className="font-black text-sm uppercase tracking-widest mb-3">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
