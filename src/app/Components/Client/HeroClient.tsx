"use client";
import { useEffect, useState } from "react";
const StatItem = ({ label, value }: { label: string; value: number }) => (
  <div className="text-right">
    <div className="text-4xl font-black text-[#c9a84c] leading-none">
      {value}+
    </div>
    <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-2">
      {label}
    </div>
  </div>
);

export default function HeroClient() {
  const [counts, setCounts] = useState({ projects: 0, years: 0, clients: 0 });

  useEffect(() => {
    const targets = { projects: 150, years: 12, clients: 80 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounts({
        projects: Math.round((targets.projects / steps) * currentStep),
        years: Math.round((targets.years / steps) * currentStep),
        clients: Math.round((targets.clients / steps) * currentStep),
      });

      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);
  return (
    <div className="hidden md:flex absolute bottom-12 right-6 space-x-12">
      <StatItem label="Projects Done" value={counts.projects} />
      <StatItem label="Years Active" value={counts.years} />
      <StatItem label="Happy Clients" value={counts.clients} />
    </div>
  );
}
