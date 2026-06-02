import React from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { Activity, Star, Sparkles } from 'lucide-react';

export const PetStatusBars: React.FC = () => {
  const { petSatiety, petSatisfaction, petLevel } = usePettiStore();

  const getSatietyColor = (val: number) => {
    if (val <= 20) return 'from-accent-coral to-red-400 shadow-sm';
    if (val <= 50) return 'from-satiety/80 to-satiety shadow-sm';
    return 'from-satiety to-[#E08A4E] shadow-sm';
  };

  const getSatietyText = (val: number) => {
    if (val <= 20) return '배고파요 😭';
    if (val <= 50) return '출출해요 🥪';
    return '배불러요 🍪';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 select-none font-sans">
      {/* Satiety Gauge */}
      <div className="bg-white p-4 rounded-[24px] flex flex-col justify-between shadow-soft border border-milktea/25">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-milktea-deep flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-satiety" />
            포만감 (Satiety)
          </span>
          <span className="text-[9px] font-bold text-satiety bg-satiety/10 border border-satiety/20 px-2 py-0.5 rounded-full shadow-sm">
            {getSatietyText(petSatiety)} {petSatiety}/100
          </span>
        </div>
        
        {/* Progress Bar Track */}
        <div className="w-full h-4 bg-cream-dark/50 border border-milktea/20 rounded-full overflow-hidden shadow-inner p-[2px]">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${getSatietyColor(petSatiety)} transition-all duration-500 ease-out`}
            style={{ width: `${petSatiety}%` }}
          />
        </div>
        <p className="text-[9px] text-slate-400 mt-2 font-medium leading-relaxed">
          하루/주중 할 일을 끝내면 배가 든든해요. (30초마다 자연 감소)
        </p>
      </div>

      {/* Satisfaction Gauge */}
      <div className="bg-white p-4 rounded-[24px] flex flex-col justify-between relative overflow-hidden shadow-soft border border-milktea/25">
        {/* Sparkle background for 100% */}
        {petSatisfaction >= 100 && (
          <div className="absolute right-2 top-2 w-8 h-8 pointer-events-none opacity-45">
            <Sparkles className="w-full h-full text-satisfaction animate-spin" />
          </div>
        )}

        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-milktea-deep flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-satisfaction/20 text-satisfaction" />
            만족감 (Satisfaction)
          </span>
          <div className="flex items-center gap-1">
            {petSatisfaction >= 100 && (
              <span className="text-[8px] font-bold text-white bg-satisfaction px-1.5 py-0.5 rounded-full animate-pulse select-none shadow-[0_2px_6px_rgba(212,163,115,0.4)]">
                진화 가능!
              </span>
            )}
            <span className="text-[9px] font-bold text-satisfaction bg-satisfaction/10 border border-satisfaction/20 px-2 py-0.5 rounded-full shadow-sm">
              {petSatisfaction}/100
            </span>
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-4 bg-cream-dark/50 border border-milktea/20 rounded-full overflow-hidden shadow-inner p-[2px]">
          <div
            className={`h-full rounded-full bg-gradient-to-r from-satisfaction to-amber-400 shadow-sm transition-all duration-500 ease-out`}
            style={{ width: `${petSatisfaction}%` }}
          />
        </div>
        <p className="text-[9px] text-slate-400 mt-2 font-medium leading-relaxed">
          {petLevel === 3 
            ? '최종 진화 완료! 오늘 하루도 기분 좋게 펫을 돌봐봐요.'
            : '★3 어려움 일을 해결하면 만족감이 오르고 성장을 촉진해요.'
          }
        </p>
      </div>
    </div>
  );
};

