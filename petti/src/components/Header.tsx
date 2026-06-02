import React from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { Settings, Sparkles, Trophy, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
  const { petName, petLevel, petEvolutionType, setIsSettingsOpen, setUser } = usePettiStore();

  const getLevelName = () => {
    if (petLevel === 1) return '아기 슬라임 💧';
    if (petLevel === 2) return '주니어 패티 🐾';
    switch (petEvolutionType) {
      case 'dev': return '코딩냥이 💻🐱';
      case 'fit': return '헬스댕이 🏋️‍♂️🐶';
      case 'art': return '화가바니 🎨🐰';
      case 'cozy': return '포근곰이 🐻💤';
      default: return '진화형 패티 ✨';
    }
  };

  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-milktea-dark/20 sticky top-0 z-40 px-6 py-3.5 flex items-center justify-between transition-all select-none mx-4 my-2.5 rounded-2xl shadow-soft">
      {/* Brand Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-gradient-to-tr from-matcha to-matcha-dark rounded-xl flex items-center justify-center shadow-soft">
          <Sparkles className="w-4.5 h-4.5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-matcha-deep m-0 leading-none flex items-center gap-1.5 font-title">
            petti <span className="text-[9px] font-bold text-matcha-dark bg-matcha-light/60 border border-matcha/30 px-2 py-0.5 rounded-full font-sans tracking-wide">MVP</span>
          </h1>
          <p className="text-[9px] text-milktea-deep mt-1 tracking-wider font-sans uppercase">AI Gamified Todo</p>
        </div>
      </div>

      {/* Pet Status Summary Pill */}
      <div className="hidden sm:flex items-center gap-2 bg-cream-light border border-milktea/40 px-4 py-1.5 rounded-full text-xs text-[#4A4540] font-medium shadow-soft transition-all hover:bg-cream-dark/30">
        <Trophy className="w-3.5 h-3.5 text-satisfaction" />
        <span className="font-bold text-milktea-deep">{petName}</span>
        <span className="w-1.5 h-1.5 bg-matcha rounded-full animate-pulse-subtle"></span>
        <span className="text-[#8A7A71]">{getLevelName()} (Lv. {petLevel})</span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {/* Settings Action */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-milktea/40 hover:bg-cream-light hover:border-milktea-dark/50 text-[#8A7A71] transition-all shadow-soft group"
          title="환경 설정"
        >
          <Settings className="w-4.5 h-4.5 transition-transform duration-500 group-hover:rotate-90" />
        </button>

        {/* Logout Action */}
        <button
          onClick={() => {
            if (confirm('로그아웃 하시겠습니까?')) {
              setUser(null);
            }
          }}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-accent-coral/10 border border-accent-coral/25 hover:bg-accent-coral hover:text-white hover:border-accent-coral hover:shadow-[0_4px_12px_rgba(231,136,120,0.25)] transition-all text-accent-coral shadow-soft"
          title="로그아웃"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>

  );
};
