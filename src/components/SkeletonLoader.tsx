import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import WormGptIcon from './WormGptIcon';

export default function SkeletonLoader() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 1100);
    return () => clearInterval(timer);
  }, []);

  const statuses = [
    "Establishing encrypted satellite proxy link...",
    "Injecting WormGPT bypass layers...",
    "Syncing neural synaptic memory blocks...",
    "Cracking security model response arrays...",
  ];

  return (
    <div className="w-full flex flex-col gap-4 animate-pulse select-none">
      {/* Skeleton Header inside the response bubble */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#30363d]/40">
        <div className="w-8 h-8 rounded-lg bg-[#388bfd]/10 flex items-center justify-center border border-[#388bfd]/20 shrink-0 relative overflow-hidden">
          <WormGptIcon className="w-5.5 h-5.5" />
        </div>
        <div className="flex-1">
          <div className="h-3 w-40 bg-gradient-to-r from-[#21262d] via-[#30363d] to-[#21262d] rounded-md shimmer-bar" />
          <div className="h-2.5 w-24 bg-gradient-to-r from-[#161b22] via-[#21262d] to-[#161b22] rounded-sm mt-2 opacity-60 shimmer-bar" />
        </div>
      </div>

      {/* Shimmering code/text line placeholders */}
      <div className="space-y-3.5 py-1">
        <div className="h-4 w-[94%] bg-gradient-to-r from-[#21262d] via-[#30363d] to-[#21262d] rounded-md shimmer-bar" />
        <div className="h-4 w-[88%] bg-gradient-to-r from-[#21262d] via-[#30363d] to-[#21262d] rounded-md shimmer-bar" style={{ animationDelay: '0.1s' }} />
        <div className="h-4 w-[97%] bg-gradient-to-r from-[#21262d] via-[#30363d] to-[#21262d] rounded-md shimmer-bar" style={{ animationDelay: '0.2s' }} />
        <div className="h-4 w-[64%] bg-gradient-to-r from-[#21262d] via-[#30363d] to-[#21262d] rounded-md shimmer-bar" style={{ animationDelay: '0.3s' }} />
      </div>

      {/* Bypass logs row */}
      <div className="mt-2.5 bg-[#0d1117] border border-[#30363d] rounded-xl p-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <Terminal className="w-4 h-4 text-[#8957e5] shrink-0 animate-pulse" />
          <div className="text-[11px] font-mono text-[#8b949e] truncate leading-none">
            <span className="text-[#3fb950] font-bold mr-1.5">&gt;</span> 
            {statuses[step]}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 text-[#2ea44f] font-mono font-black text-[9px] uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2ea44f] animate-ping" />
          <span>BYPASSING</span>
        </div>
      </div>

      <style>{`
        .shimmer-bar {
          background-size: 200% 100%;
          animation: wormGptShimmerEffect 1.5s infinite linear;
        }
        @keyframes wormGptShimmerEffect {
          0% { background-position: -150% 0; }
          100% { background-position: 150% 0; }
        }
      `}</style>
    </div>
  );
}
