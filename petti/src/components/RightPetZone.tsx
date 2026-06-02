import React from 'react';
import { PetStatusBars } from './PetStatusBars';
import { PetCanvas } from './PetCanvas';
import { Heart, Home } from 'lucide-react';

export const RightPetZone: React.FC = () => {
  return (
    <div className="bg-white/85 backdrop-blur-md border border-milktea/50 rounded-[32px] p-5 md:p-7 shadow-milky flex flex-col h-[calc(100vh-140px)] min-h-[600px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-milktea/20">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-milktea-light rounded-2xl flex items-center justify-center text-milktea-deep">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#8A7A71] m-0">패티의 방</h2>
            <p className="text-[11px] text-milktea-deep mt-0.5">포만감과 만족감 게이지를 높이고 펫을 진화시키세요!</p>
          </div>
        </div>

        {/* Small Love icon state */}
        <div className="flex items-center gap-1.5 text-xs text-milktea-deep font-semibold">
          <Heart className="w-4 h-4 text-accent-coral animate-pulse" />
          <span>성장하는 패티</span>
        </div>
      </div>

      {/* Double gauge bars */}
      <div className="mb-4">
        <PetStatusBars />
      </div>

      {/* Canvas environment workspace */}
      <div className="flex-1 min-h-0 bg-cream-dark/30 rounded-2xl border border-milktea/30 overflow-hidden relative">
        <PetCanvas />
      </div>
    </div>
  );
};
