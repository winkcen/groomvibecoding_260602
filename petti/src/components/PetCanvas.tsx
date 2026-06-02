import React, { useState, useEffect } from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Settings } from 'lucide-react';

export const PetCanvas: React.FC = () => {
  const {
    petLevel,
    petEvolutionType,
    petSatiety,
    petSatisfaction,
    petName,
    petSpeech,
    lastDrawnFood,
    clearLastFood,
    evolvePet,
    setIsSettingsOpen
  } = usePettiStore();

  const [isEvolving, setIsEvolving] = useState(false);
  const [showEvolCeremony, setShowEvolCeremony] = useState(false);
  const [isPetting, setIsPetting] = useState(false);

  // Clear food draw overlay after duration
  useEffect(() => {
    if (lastDrawnFood) {
      const timer = setTimeout(() => {
        clearLastFood();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [lastDrawnFood, clearLastFood]);

  const handleEvolveClick = () => {
    setIsEvolving(true);
    setShowEvolCeremony(true);
    
    // Play transition
    setTimeout(() => {
      evolvePet();
      setIsEvolving(false);
    }, 2500);
  };

  // Close ceremony overlay
  const handleCloseCeremony = () => {
    setShowEvolCeremony(false);
  };

  // Interactive Petting reaction
  const handlePetting = () => {
    if (isPetting) return;
    setIsPetting(true);
    
    const petSpeeches = [
      "헤헤, 쓰다듬어줘서 기분 좋다뀨! ❤️",
      "패티의 머리가 포근포근해졌다뀨! ✨",
      "더 열심히 할 일 할 기운이 솟아난다뀨! 🌿",
      "이따 가챠로 맛있는 고기 뽑아줄거냐뀨? 🍖",
      "골골골... 쓰담쓰담 최고라뀨... 🐾",
      "주인님도 오늘도 화이팅이다뀨! 힘내라뀨! 🌟"
    ];
    const randomSpeech = petSpeeches[Math.floor(Math.random() * petSpeeches.length)];
    usePettiStore.setState({ petSpeech: randomSpeech });

    setTimeout(() => {
      setIsPetting(false);
    }, 1000);
  };

  // Render high-quality custom SVG vector characters
  const renderPetSvg = (level: 1 | 2 | 3, type: string) => {
    const isSleeping = petSatiety === 0;

    // Center point is x=100, feet line is at y=160
    return (
      <motion.g
        animate={isPetting 
          ? { y: [0, -22, 0], scaleY: [1, 0.82, 1.18, 1] } 
          : isSleeping 
            ? { scaleY: [1, 0.93, 1] } 
            : { scaleY: [1, 1.04, 0.97, 1], y: [0, -4, 1, 0] }}
        transition={{ repeat: isPetting ? 0 : Infinity, duration: isPetting ? 0.8 : isSleeping ? 3 : 2, ease: 'easeInOut' }}
        style={{ transformOrigin: '100px 160px' }}
      >
        {/* Shadow under the pet */}
        <ellipse cx="100" cy="161" rx={level === 1 ? 40 : 48} ry="7.5" fill="#A39387" opacity="0.6" />

        {/* Level 1: Baby Sprout Chick */}
        {level === 1 && (
          <g>
            {/* Feet */}
            <path d="M 85,158 Q 80,165 88,165" stroke="#FF8F5B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M 115,158 Q 120,165 112,165" stroke="#FF8F5B" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Wings */}
            <path d="M 62,120 Q 48,122 53,130 Q 64,128 62,120" fill="#FFD166" />
            <path d="M 138,120 Q 152,122 147,130 Q 136,128 138,120" fill="#FFD166" />

            {/* Body */}
            <ellipse cx="100" cy="125" rx="41" ry="36" fill="#FFD166" />

            {/* Cheeks */}
            <ellipse cx="78" cy="128" rx="7" ry="5.5" fill="#FFB3C1" opacity="0.8" />
            <ellipse cx="122" cy="128" rx="7" ry="5.5" fill="#FFB3C1" opacity="0.8" />

            {/* Eyes */}
            {isSleeping ? (
              <>
                <path d="M 83,118 Q 87,121 91,118" stroke="#4A3B32" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 109,118 Q 113,121 117,118" stroke="#4A3B32" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="87" cy="118" r="4.5" fill="#4A3B32" />
                <circle cx="85.5" cy="116.5" r="1.5" fill="white" />
                <circle cx="113" cy="118" r="4.5" fill="#4A3B32" />
                <circle cx="111.5" cy="116.5" r="1.5" fill="white" />
              </>
            )}

            {/* Beak */}
            <polygon points="96,120 104,120 100,128" fill="#FF8F5B" />

            {/* Head Sprout */}
            <path d="M 100,90 Q 98,82 100,76" stroke="#8A7A71" strokeWidth="2" fill="none" />
            <path d="M 100,76 Q 93,71 95,66 Q 101,68 100,76 Z" fill="#7A9A60" />
            <path d="M 100,76 Q 107,71 105,66 Q 99,68 100,76 Z" fill="#95BB72" />
          </g>
        )}

        {/* Level 2: Chubby Hamster */}
        {level === 2 && (
          <g>
            {/* Feet */}
            <ellipse cx="75" cy="161" rx="8" ry="4" fill="#FFD166" />
            <ellipse cx="125" cy="161" rx="8" ry="4" fill="#FFD166" />

            {/* Ears */}
            <ellipse cx="75" cy="90" rx="14" ry="14" fill="#D4A373" />
            <ellipse cx="75" cy="90" rx="8" ry="8" fill="#FFB3C1" />
            <ellipse cx="125" cy="90" rx="14" ry="14" fill="#D4A373" />
            <ellipse cx="125" cy="90" rx="8" ry="8" fill="#FFB3C1" />

            {/* Body */}
            <path d="M 80,95 C 65,95 54,115 54,140 C 54,160 70,163 100,163 C 130,163 146,160 146,140 C 146,115 135,95 120,95 Z" fill="#D4A373" />

            {/* White Tummy */}
            <ellipse cx="100" cy="140" rx="31" ry="23" fill="#FEFAE0" />

            {/* Cheeks */}
            <ellipse cx="73" cy="130" rx="8" ry="5" fill="#FF9F9F" opacity="0.8" />
            <ellipse cx="127" cy="130" rx="8" ry="5" fill="#FF9F9F" opacity="0.8" />

            {/* Eyes */}
            {isSleeping ? (
              <>
                <path d="M 80,120 Q 85,123 90,120" stroke="#4A3B32" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 110,120 Q 115,123 120,120" stroke="#4A3B32" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="85" cy="120" r="5.5" fill="#4A3B32" />
                <circle cx="83" cy="118" r="1.8" fill="white" />
                <circle cx="115" cy="120" r="5.5" fill="#4A3B32" />
                <circle cx="113" cy="118" r="1.8" fill="white" />
              </>
            )}

            {/* Nose & Mouth */}
            <circle cx="100" cy="124" r="2.5" fill="#C86D6D" />
            <path d="M 96,128 Q 100,131 100,128 Q 100,131 104,128" stroke="#4A3B32" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Hand Paws */}
            <ellipse cx="80" cy="145" rx="5" ry="4" fill="#FEFAE0" stroke="#D4A373" strokeWidth="1.2" />
            <ellipse cx="120" cy="145" rx="5" ry="4" fill="#FEFAE0" stroke="#D4A373" strokeWidth="1.2" />
          </g>
        )}

        {/* Level 3: Evolved Forms */}
        {level === 3 && (
          <g>
            {/* 1. Dev Cat */}
            {type === 'dev' && (
              <g>
                {/* Ears */}
                <polygon points="56,102 76,82 50,68" fill="#8D99AE" />
                <polygon points="58,98 72,84 54,74" fill="#FFB3C1" />
                <polygon points="144,102 124,82 150,68" fill="#8D99AE" />
                <polygon points="142,98 128,84 146,74" fill="#FFB3C1" />

                {/* Body */}
                <path d="M 75,90 C 60,90 49,110 49,135 C 49,158 64,160 100,160 C 136,160 151,158 151,135 C 151,110 140,90 125,90 Z" fill="#8D99AE" />

                {/* Tummy */}
                <ellipse cx="100" cy="138" rx="25" ry="18" fill="#F8F9FA" />

                {/* Cheeks */}
                <circle cx="70" cy="125" r="5" fill="#FFB3C1" opacity="0.6" />
                <circle cx="130" cy="125" r="5" fill="#FFB3C1" opacity="0.6" />

                {/* Glasses rims and connection */}
                <circle cx="83" cy="115" r="11" stroke="#2B2D42" strokeWidth="2.2" fill="none" />
                <circle cx="117" cy="115" r="11" stroke="#2B2D42" strokeWidth="2.2" fill="none" />
                <line x1="94" y1="115" x2="106" y2="115" stroke="#2B2D42" strokeWidth="2.2" />

                {/* Eyes */}
                {isSleeping ? (
                  <>
                    <path d="M 78,115 Q 83,118 88,115" stroke="#2B2D42" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <path d="M 112,115 Q 117,118 122,115" stroke="#2B2D42" strokeWidth="2" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="83" cy="115" r="3.5" fill="#2B2D42" />
                    <circle cx="117" cy="115" r="3.5" fill="#2B2D42" />
                  </>
                )}

                {/* Mouth & Nose */}
                <polygon points="98,121 102,121 100,123" fill="#2B2D42" />
                <path d="M 97,125 Q 100,127 100,125 Q 100,127 103,125" stroke="#2B2D42" strokeWidth="1.2" fill="none" strokeLinecap="round" />

                {/* Tiny laptop */}
                <path d="M 72,156 L 128,156 L 133,162 L 67,162 Z" fill="#D8E2DC" stroke="#9A8C98" strokeWidth="1.2" />
                <rect x="76" y="141" width="48" height="15" rx="2" fill="#4A4E69" stroke="#9A8C98" strokeWidth="1" />
                <line x1="76" y1="158" x2="124" y2="158" stroke="#9A8C98" strokeWidth="0.8" />
                <circle cx="100" cy="148" r="2" fill="white" opacity="0.9" />

                {/* Paws on keyboard */}
                <ellipse cx="80" cy="154" rx="5" ry="4" fill="#8D99AE" />
                <ellipse cx="120" cy="154" rx="5" ry="4" fill="#8D99AE" />
              </g>
            )}

            {/* 2. Fit Puppy */}
            {type === 'fit' && (
              <g>
                {/* Floppy Ears */}
                <ellipse cx="49" cy="115" rx="10" ry="21" fill="#E76F51" />
                <ellipse cx="151" cy="115" rx="10" ry="21" fill="#E76F51" />

                {/* Body */}
                <path d="M 75,95 C 60,95 49,112 49,138 C 49,158 64,160 100,160 C 136,160 151,158 151,138 C 151,112 140,95 125,95 Z" fill="#F4A261" />

                {/* Tummy */}
                <ellipse cx="100" cy="142" rx="26" ry="16" fill="#FDF0D5" />

                {/* Sweatband */}
                <rect x="62" y="93" width="76" height="11" rx="2.5" fill="#E63946" />
                <line x1="90" y1="98" x2="110" y2="98" stroke="white" strokeWidth="2.2" />

                {/* Eyes */}
                {isSleeping ? (
                  <>
                    <path d="M 80,120 Q 85,123 90,120" stroke="#264653" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 110,120 Q 115,123 120,120" stroke="#264653" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="85" cy="120" r="5.5" fill="#264653" />
                    <circle cx="83.5" cy="118.5" r="1.5" fill="white" />
                    <circle cx="115" cy="120" r="5.5" fill="#264653" />
                    <circle cx="113.5" cy="118.5" r="1.5" fill="white" />
                  </>
                )}

                {/* Cheeks */}
                <ellipse cx="73" cy="130" rx="7" ry="4" fill="#FFB3C1" opacity="0.7" />
                <ellipse cx="127" cy="130" rx="7" ry="4" fill="#FFB3C1" opacity="0.7" />

                {/* Snout */}
                <ellipse cx="100" cy="128" rx="12" ry="8" fill="#FDF0D5" />
                <ellipse cx="100" cy="125" rx="4.5" ry="3.5" fill="#264653" />
                <path d="M 98,131 Q 100,140 102,131 Z" fill="#FF8F5B" />

                {/* Dumbbell */}
                <line x1="83" y1="152" x2="117" y2="152" stroke="#6C757D" strokeWidth="3" />
                <rect x="78" y="145" width="5" height="14" rx="1.5" fill="#343A40" />
                <rect x="117" y="145" width="5" height="14" rx="1.5" fill="#343A40" />

                {/* Paws */}
                <circle cx="85" cy="151" r="5.5" fill="#F4A261" />
                <circle cx="115" cy="151" r="5.5" fill="#F4A261" />
              </g>
            )}

            {/* 3. Art Bunny */}
            {type === 'art' && (
              <g>
                {/* Long Ears */}
                <ellipse cx="68" cy="65" rx="9" ry="25" fill="#F8F9FA" stroke="#E2E8F0" strokeWidth="1" transform="rotate(-10 68 65)" />
                <ellipse cx="68" cy="65" rx="5" ry="20" fill="#FFD1D1" transform="rotate(-10 68 65)" />
                <ellipse cx="132" cy="65" rx="9" ry="25" fill="#F8F9FA" stroke="#E2E8F0" strokeWidth="1" transform="rotate(10 132 65)" />
                <ellipse cx="132" cy="65" rx="5" ry="20" fill="#FFD1D1" transform="rotate(10 132 65)" />

                {/* Body */}
                <path d="M 75,95 C 60,95 49,112 49,138 C 49,158 64,160 100,160 C 136,160 151,158 151,138 C 151,112 140,95 125,95 Z" fill="#F8F9FA" stroke="#E2E8F0" strokeWidth="1" />

                {/* Tummy */}
                <ellipse cx="100" cy="142" rx="25" ry="16" fill="#FFF" />

                {/* Artist Beret */}
                <path d="M 110,85 C 105,75 130,70 140,82 Z" fill="#FF7096" />
                <line x1="125" y1="73" x2="125" y2="70" stroke="#FF7096" strokeWidth="2" />

                {/* Eyes */}
                {isSleeping ? (
                  <>
                    <path d="M 80,120 Q 85,123 90,120" stroke="#4E3D30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 110,120 Q 115,123 120,120" stroke="#4E3D30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx="85" cy="120" r="5.5" fill="#4E3D30" />
                    <circle cx="83.2" cy="118.2" r="1.5" fill="white" />
                    <circle cx="115" cy="120" r="5.5" fill="#4E3D30" />
                    <circle cx="113.2" cy="118.2" r="1.5" fill="white" />
                  </>
                )}

                {/* Cheeks */}
                <circle cx="72" cy="128" r="5.5" fill="#FFB3C1" opacity="0.8" />
                <circle cx="128" cy="128" r="5.5" fill="#FFB3C1" opacity="0.8" />

                {/* Nose */}
                <polygon points="98,124 102,124 100,126" fill="#FF8F5B" />

                {/* Palette */}
                <ellipse cx="71" cy="151" rx="13" ry="9" fill="#D4A373" stroke="#8A7A71" strokeWidth="1" />
                <circle cx="66" cy="149" r="2" fill="#E63946" />
                <circle cx="71" cy="147" r="2" fill="#4EA8DE" />
                <circle cx="76" cy="151" r="2" fill="#FFD166" />

                {/* Brush */}
                <line x1="120" y1="155" x2="131" y2="141" stroke="#8A7A71" strokeWidth="2.2" />
                <path d="M 131,141 L 134,137 L 137,140 Z" fill="#3D3D3D" />
                <circle cx="134" cy="137" r="1.2" fill="#4EA8DE" />
              </g>
            )}

            {/* 4. Cozy Bear */}
            {(type === 'cozy' || type === 'none') && (
              <g>
                {/* Round Ears */}
                <circle cx="72" cy="90" r="13" fill="#9C6644" />
                <circle cx="72" cy="90" r="7" fill="#E6A07E" />
                <circle cx="128" cy="90" r="13" fill="#9C6644" />
                <circle cx="128" cy="90" r="7" fill="#E6A07E" />

                {/* Body */}
                <path d="M 75,95 C 60,95 49,112 49,138 C 49,158 64,160 100,160 C 136,160 151,158 151,138 C 151,112 140,95 125,95 Z" fill="#9C6644" />

                {/* Cheeks */}
                <ellipse cx="73" cy="127" rx="7" ry="4" fill="#FFB3C1" opacity="0.8" />
                <ellipse cx="127" cy="127" rx="7" ry="4" fill="#FFB3C1" opacity="0.8" />

                {/* Snout */}
                <ellipse cx="100" cy="129" rx="10" ry="7" fill="#FDF0D5" />
                <circle cx="100" cy="126" r="3" fill="#4E3D30" />

                {/* Eyes */}
                {isSleeping ? (
                  <>
                    <path d="M 79,120 Q 84,123 89,120" stroke="#4E3D30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 111,120 Q 116,123 121,120" stroke="#4E3D30" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <path d="M 80,121 Q 85,124 90,121" stroke="#4E3D30" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                    <path d="M 110,121 Q 115,124 120,121" stroke="#4E3D30" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  </>
                )}

                {/* Cozy Blanket */}
                <path d="M 52,135 C 52,135 60,162 100,162 C 140,162 148,135 148,135 C 148,135 130,132 100,132 C 70,132 52,135 52,135 Z" fill="#A8DADC" stroke="#457B9D" strokeWidth="1" />
                <circle cx="68" cy="148" r="2.5" fill="#E63946" opacity="0.8" />
                <circle cx="85" cy="154" r="2.5" fill="#FFD166" opacity="0.8" />
                <circle cx="115" cy="154" r="2.5" fill="white" opacity="0.8" />
                <circle cx="132" cy="148" r="2.5" fill="#E63946" opacity="0.8" />
              </g>
            )}
          </g>
        )}
      </motion.g>
    );
  };

  return (
    <div className="w-full h-full flex flex-col select-none">
      {/* 1. Room Viewport Container */}
      <div className="relative flex-1 w-full rounded-[24px] overflow-hidden border border-milktea/20 bg-[#FCF8F5] shadow-inner">
        
        {/* Sunny Room Environment SVG (0 0 400 300) */}
        <div className="absolute inset-0 select-none">
          <svg className="w-full h-full object-cover" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
            {/* Wall background - Bright Milk-Beige Wall */}
            <rect x="0" y="0" width="400" height="220" fill="#FAF6F2" />
            
            {/* Wallpaper vertical stripe patterns */}
            <line x1="40" y1="0" x2="40" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="80" y1="0" x2="80" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="120" y1="0" x2="120" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="160" y1="0" x2="160" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="200" y1="0" x2="200" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="240" y1="0" x2="240" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="280" y1="0" x2="280" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="320" y1="0" x2="320" y2="220" stroke="#F5EFEB" strokeWidth="2" />
            <line x1="360" y1="0" x2="360" y2="220" stroke="#F5EFEB" strokeWidth="2" />

            {/* Sunny Window showing Blue Sky & Small Cloud */}
            <g transform="translate(180, 20)">
              {/* Window glass pane */}
              <rect x="0" y="0" width="56" height="64" rx="4" fill="#A8DADC" opacity="0.6" stroke="#D0B8AC" strokeWidth="2" />
              {/* Cloud behind window */}
              <circle cx="28" cy="30" r="10" fill="white" opacity="0.8" />
              <circle cx="20" cy="34" r="8" fill="white" opacity="0.8" />
              <circle cx="36" cy="34" r="8" fill="white" opacity="0.8" />
              {/* Window panes lines */}
              <line x1="28" y1="0" x2="28" y2="64" stroke="#D0B8AC" strokeWidth="1.5" />
              <line x1="0" y1="32" x2="56" y2="32" stroke="#D0B8AC" strokeWidth="1.5" />
            </g>
            
            {/* Miniature Framed Cozy Mint-Green Door */}
            <g transform="translate(45, 42)">
              {/* Wooden frame */}
              <rect x="0" y="0" width="34" height="52" rx="2" fill="#D0B8AC" stroke="#BFA498" strokeWidth="1.5" />
              {/* Mint-Green Door body */}
              <rect x="3" y="3" width="28" height="46" rx="1" fill="#EAF0E6" />
              {/* Panels inside door */}
              <rect x="6" y="6" width="10" height="18" fill="none" stroke="#7A9A60" strokeWidth="0.8" opacity="0.5" />
              <rect x="18" y="6" width="10" height="18" fill="none" stroke="#7A9A60" strokeWidth="0.8" opacity="0.5" />
              <rect x="6" y="27" width="10" height="18" fill="none" stroke="#7A9A60" strokeWidth="0.8" opacity="0.5" />
              <rect x="18" y="27" width="10" height="18" fill="none" stroke="#7A9A60" strokeWidth="0.8" opacity="0.5" />
              {/* Gold doorknobs */}
              <circle cx="15" cy="24" r="1.5" fill="#D4A373" />
              <circle cx="19" cy="24" r="1.5" fill="#D4A373" />
            </g>

            {/* Small Hanging Pot on Left Wall */}
            <g transform="translate(18, 92)">
              {/* Pot */}
              <path d="M 0,0 L 10,0 L 8,12 L 2,12 Z" fill="#D0B8AC" stroke="#8A7A71" strokeWidth="0.8" />
              {/* String */}
              <line x1="5" y1="0" x2="5" y2="-45" stroke="#8A7A71" strokeWidth="0.8" />
              {/* Little plant vine */}
              <path d="M 5,2 Q -4,8 0,16" stroke="#7A9A60" strokeWidth="1.5" fill="none" />
              <path d="M 5,2 Q 14,8 10,16" stroke="#7A9A60" strokeWidth="1.5" fill="none" />
            </g>

            {/* Broad-leaf Plant in Clay Pot */}
            <g transform="translate(325, 172)">
              {/* Clay Pot */}
              <path d="M 6,32 L 24,32 L 21,55 L 9,55 Z" fill="#D88D7F" stroke="#C0766A" strokeWidth="1.5" />
              <rect x="4" y="28" width="22" height="4" rx="1" fill="#D88D7F" stroke="#C0766A" strokeWidth="1.5" />
              
              {/* Plant Sprouting Leaves */}
              <path d="M 15,28 Q -8,-2 2,-25 C 8,-10 12,5 15,28 Z" fill="#4E6A39" stroke="#364B27" strokeWidth="0.8" />
              <path d="M 15,28 Q -20,8 -10,0 C 0,5 10,15 15,28 Z" fill="#7A9A60" stroke="#364B27" strokeWidth="0.8" />
              <path d="M 15,28 Q 12,-15 18,-35 C 24,-20 22,0 15,28 Z" fill="#364B27" stroke="#364B27" strokeWidth="0.8" />
              <path d="M 15,28 Q 38,-2 28,-25 C 22,-10 20,5 15,28 Z" fill="#4E6A39" stroke="#364B27" strokeWidth="0.8" />
              <path d="M 15,28 Q 45,12 35,2 C 25,5 20,15 15,28 Z" fill="#EAF0E6" stroke="#4E3D30" strokeWidth="0.8" />
            </g>

            {/* Baseboard Trim */}
            <rect x="0" y="212" width="400" height="8" fill="#D0B8AC" />
            <line x1="0" y1="212" x2="400" y2="212" stroke="#BFA498" strokeWidth="1.5" />

            {/* Wooden Floor Planks running horizontally */}
            <rect x="0" y="220" width="400" height="80" fill="#E6D8CE" />
            <line x1="0" y1="240" x2="400" y2="240" stroke="#C8B4A6" strokeWidth="1.2" />
            <line x1="0" y1="260" x2="400" y2="260" stroke="#C8B4A6" strokeWidth="1.2" />
            <line x1="0" y1="280" x2="400" y2="280" stroke="#C8B4A6" strokeWidth="1.2" />

            {/* Carpets overlapping on floor */}
            {/* Left Mat */}
            <path d="M 15,225 L 135,225 L 105,295 L 0,295 Z" fill="rgba(122, 154, 96, 0.1)" />
            <ellipse cx="55" cy="265" rx="28" ry="8" stroke="rgba(122, 154, 96, 0.2)" strokeWidth="1.5" strokeDasharray="4,3" fill="none" />
            
            {/* Middle Mat */}
            <path d="M 125,230 L 260,230 L 235,285 L 100,285 Z" fill="rgba(232, 216, 208, 0.4)" />

            {/* Right Mat */}
            <path d="M 235,235 L 380,235 L 360,295 L 215,295 Z" fill="rgba(208, 184, 172, 0.45)" />

            {/* Wooden Pet Bed Sofa on the right Mat */}
            <g>
              <path d="M 292,230 C 292,210 358,210 358,230 Z" fill="#D0B8AC" stroke="#8A7A71" strokeWidth="1.5" />
              {/* Posts */}
              <rect x="286" y="215" width="5" height="28" rx="1.5" fill="#8A7A71" stroke="#76655B" strokeWidth="1" />
              <circle cx="288.5" cy="215" r="3" fill="#D0B8AC" stroke="#76655B" strokeWidth="1" />
              <rect x="359" y="215" width="5" height="28" rx="1.5" fill="#8A7A71" stroke="#76655B" strokeWidth="1" />
              <circle cx="361.5" cy="215" r="3" fill="#D0B8AC" stroke="#76655B" strokeWidth="1" />
              
              {/* Cushion - Cozy Pink */}
              <rect x="292" y="233" width="66" height="10" rx="3.5" fill="#FDF2E9" stroke="#E8D8D0" strokeWidth="1" />
              <circle cx="310" cy="238" r="1.5" fill="#E8D8D0" />
              <circle cx="325" cy="238" r="1.5" fill="#E8D8D0" />
              <circle cx="340" cy="238" r="1.5" fill="#E8D8D0" />
              
              {/* Frame Base */}
              <rect x="289" y="238" width="72" height="12" rx="2.5" fill="#8A7A71" stroke="#76655B" strokeWidth="1.5" />
            </g>

            {/* Mascot SVG Character Graphics (centered at x=200, bottom y=245) */}
            <g transform="translate(100, 85)">
              {renderPetSvg(petLevel, petEvolutionType)}
            </g>
          </svg>
        </div>

        {/* 2. Speech Bubble Overlay */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 w-full max-w-[260px] select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={petSpeech}
              initial={{ scale: 0.9, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 8 }}
              className="bg-white border border-milktea/45 px-4 py-2.5 rounded-[22px] shadow-soft text-xs text-[#4A4540] relative text-center font-bold leading-relaxed"
            >
              {petSpeech}
              {/* Bubble Tail pointing directly down */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r border-b border-milktea/45 rotate-45" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. Evolve Button Overlay */}
        {petSatisfaction >= 100 && petLevel < 3 && (
          <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.button
              onClick={handleEvolveClick}
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.1, 1], rotate: [0, -1, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              className="bg-gradient-to-r from-satisfaction to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs px-4 py-2.5 rounded-full border-2 border-white shadow-soft flex items-center gap-1 cursor-pointer select-none hover-shake"
            >
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              진화하기! (Lv.{petLevel + 1})
            </motion.button>
          </div>
        )}

        {/* 4. Food Draw Overlay */}
        <AnimatePresence>
          {lastDrawnFood && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0, y: 60 }}
              animate={{
                scale: [0.3, 1.3, 1],
                opacity: 1,
                y: [60, -30, 0],
                x: [0, 0, 0]
              }}
              exit={{ scale: 0.5, opacity: 0, y: 80 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-white border border-milktea/40 p-5 rounded-3xl shadow-milky flex flex-col items-center gap-2 select-none text-center"
            >
              <span className="text-xs font-bold text-satisfaction uppercase tracking-widest flex items-center gap-1 font-title">
                <Zap className="w-3.5 h-3.5 fill-satisfaction text-satisfaction" /> Gacha Reward!
              </span>
              <div className="w-16 h-16 bg-satisfaction/10 rounded-2xl border border-satisfaction/20 flex items-center justify-center text-4xl shadow-inner relative animate-bounce-slow">
                {lastDrawnFood.emoji}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-satisfaction opacity-40"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#4A4540] m-0">{lastDrawnFood.name}</p>
                <p className="text-[10px] text-slate-400 mt-1">포만감 +{lastDrawnFood.satietyGain} | 만족감 +{lastDrawnFood.satisfactionGain}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 5. Evolution Ceremony Overlay */}
        <AnimatePresence>
          {showEvolCeremony && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/95 backdrop-blur-md z-40 flex flex-col items-center justify-center p-4 text-center select-none"
            >
              {/* Rays */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                className="absolute w-72 h-72 rounded-full border border-dashed border-satisfaction/20 opacity-40 flex items-center justify-center"
              >
                <Sparkles className="w-10 h-10 text-satisfaction" />
              </motion.div>

              {/* Cocoon */}
              <motion.div
                animate={isEvolving ? {
                  scale: [1, 1.6, 0.8, 1.2],
                  rotate: [0, 180, 360]
                } : { scale: 1 }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
                className="w-32 h-32 bg-gradient-to-tr from-satisfaction to-yellow-400 rounded-full flex items-center justify-center shadow-premium border-4 border-milktea relative z-10"
              >
                {isEvolving ? (
                  <Sparkles className="w-16 h-16 text-white animate-pulse" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl">
                    {petLevel === 2 ? '🐹' : petEvolutionType === 'dev' ? '💻' : petEvolutionType === 'fit' ? '🏋️‍♂️' : petEvolutionType === 'art' ? '🎨' : '🐻'}
                  </div>
                )}

                {/* Sparks */}
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className="absolute inset-0 rounded-full border-4 border-satisfaction/50"
                />
              </motion.div>

              {/* Ceremony Info */}
              <div className="mt-6 z-10 max-w-xs">
                <h3 className="text-xl font-bold text-satisfaction font-title m-0">
                  {isEvolving ? '패티가 진화하는 중...' : '축하합니다!'}
                </h3>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  {isEvolving
                    ? '열심히 쌓은 만족감 게이지를 받아 패티가 새로운 힘을 해방하고 있어요!'
                    : `${petName}(이)가 성공적으로 진화에 성공하여 새로운 외형을 가졌습니다!`
                  }
                </p>
                
                {!isEvolving && (
                  <button
                    onClick={handleCloseCeremony}
                    className="mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-satisfaction to-amber-500 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs tracking-wider transition-all shadow-soft"
                  >
                    기뻐하기 🎉
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Cozy Care Station Panel */}
      <div className="w-full flex items-center justify-center gap-2 mt-3 bg-cream-light border border-milktea/30 p-2 rounded-2xl shadow-soft">
        {/* 1. Petting Button */}
        <button
          onClick={handlePetting}
          className="flex-1 py-2 px-3 bg-white border border-milktea/40 hover:bg-cream-light text-milktea-deep font-bold text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-all shadow-sm"
        >
          🧸 쓰담쓰담
        </button>

        {/* 2. Chat Button */}
        <button
          onClick={() => {
            const idleDialogues = [
              "오늘 할 일은 뭐가 있나뀨? 🐾",
              "열심히 할 일 완료하구 맛있는 가챠 뽑아줘! 🍪",
              "포만감이랑 만족감 게이지를 잘 관리해달라뀨! ✨",
              "뒹굴뒹굴... 주인님도 같이 쉴래? 💤",
              "항상 주인님을 응원하고 있다뀨! 힘내라뀨! 🌟"
            ];
            const randomSpeech = idleDialogues[Math.floor(Math.random() * idleDialogues.length)];
            usePettiStore.setState({ petSpeech: randomSpeech });
          }}
          className="flex-1 py-2 px-3 bg-white border border-milktea/40 hover:bg-cream-light text-milktea-deep font-bold text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-all shadow-sm"
        >
          💬 대화하기
        </button>

        {/* 3. Clean Button */}
        <button
          onClick={() => {
            usePettiStore.setState({ petSpeech: "방이 번쩍번쩍 깨끗해졌다뀨! 기분 좋다뀨! ✨" });
          }}
          className="flex-1 py-2 px-3 bg-white border border-milktea/40 hover:bg-cream-light text-milktea-deep font-bold text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-all shadow-sm"
        >
          🧼 청소하기
        </button>

        {/* 4. Settings Button */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="w-9 h-9 bg-white border border-milktea/40 hover:bg-cream-light text-[#8A7A71] rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-sm"
          title="환경 설정"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
