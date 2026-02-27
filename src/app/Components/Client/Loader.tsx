"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading)
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]">
        <div className="text-3xl font-black tracking-[0.3em] text-[#c9a84c] animate-pulse mb-4">
          SWOPNA <span className="text-[#fdfdfd]">CHITRA</span>
        </div>
        <div className="w-48 h-[2px] bg-[#222] rounded-full overflow-hidden">
          <div className="h-full bg-[#c9a84c] animate-[loading_1s_ease_forwards]"></div>
        </div>
      </div>
    );
  return <></>;
}
