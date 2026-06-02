import React, { useState } from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { X, Eye, EyeOff, Sparkles, Key, AlertTriangle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    rules,
    openaiApiKey,
    petName,
    setRules,
    setOpenaiApiKey,
    setPetName,
    resetAll
  } = usePettiStore();

  const [tempRules, setTempRules] = useState(rules);
  const [tempApiKey, setTempApiKey] = useState(openaiApiKey);
  const [tempName, setTempName] = useState(petName);
  const [showKey, setShowKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = () => {
    setRules(tempRules);
    setOpenaiApiKey(tempApiKey);
    setPetName(tempName);
    onClose();
  };

  const handleReset = () => {
    if (confirmReset) {
      resetAll();
      setTempRules({
        easyExample: "물 마시기, 가벼운 스트레칭, 방 환기하기, 이불 정리",
        mediumExample: "영어 단어 10개 외우기, 방 청소, 일기 쓰기, 독서 30분",
        hardExample: "알고리즘 문제 풀기, 헬스장 근력 운동 1시간, 기획서 작성 완료"
      });
      setTempApiKey('');
      setTempName('패티');
      setConfirmReset(false);
      onClose();
    } else {
      setConfirmReset(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-milktea-deep/45 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="glass-panel rounded-3xl border border-milktea/40 shadow-milky max-w-lg w-full z-10 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-cream-light border-b border-milktea/30 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-matcha" />
                <h3 className="font-bold text-lg text-milktea-deep m-0">petti 연구실 (설정)</h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-cream-dark/50 text-[#8A7A71] hover:text-[#4A4540] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#4A4540]">
              {/* Pet Name Section */}
              <div className="space-y-2">
                <label className="font-bold text-milktea-deep block">🐾 펫 이름 지어주기</label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-milktea bg-white text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all font-medium"
                  placeholder="귀여운 펫 이름을 적어주세요."
                />
              </div>

              {/* API Key Section */}
              <div className="space-y-2">
                <label className="font-bold text-milktea-deep block flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-matcha" /> OpenAI API Key 설정
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={tempApiKey}
                    onChange={(e) => setTempApiKey(e.target.value)}
                    className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-milktea bg-white text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all font-mono text-xs"
                    placeholder="sk-..."
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#4A4540] transition-colors"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  * API Key를 입력하지 않으면 가이드라인에 맞춘 <strong className="text-matcha-dark font-semibold">스마트 로컬 분석기</strong>가 작동하며, API Key 입력 시 실제 <strong className="text-matcha-dark font-semibold">GPT-4o-mini</strong>가 실시간으로 난이도를 판정해 줍니다.
                </p>
              </div>

              {/* Few-Shot Custom Rules */}
              <div className="space-y-4 border-t border-milktea/30 pt-4">
                <label className="font-bold text-milktea-deep block">📜 AI 난이도 판정 기준 커스텀 (Few-shot)</label>
                <p className="text-xs text-slate-400 leading-relaxed -mt-2">
                  투두 생성 시 AI가 아래 작성된 예시들을 기준으로 난이도를 대조 판정합니다. 본인의 라이프스타일에 맞게 수정해 보세요!
                </p>

                {/* Easy Rule */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500 bg-cream-dark/60 px-2.5 py-0.5 rounded-md border border-milktea/40">★ 쉬움 (하) 기준 예시</span>
                  </div>
                  <textarea
                    rows={2}
                    value={tempRules.easyExample}
                    onChange={(e) => setTempRules({ ...tempRules, easyExample: e.target.value })}
                    className="w-full p-3 rounded-xl border border-milktea bg-white text-xs text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all resize-none"
                    placeholder="가벼운 태스크들을 쉼표로 나열하세요."
                  />
                </div>

                {/* Medium Rule */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-satiety bg-satiety/10 px-2.5 py-0.5 rounded-md border border-satiety/20">★★ 보통 (중) 기준 예시</span>
                  </div>
                  <textarea
                    rows={2}
                    value={tempRules.mediumExample}
                    onChange={(e) => setTempRules({ ...tempRules, mediumExample: e.target.value })}
                    className="w-full p-3 rounded-xl border border-milktea bg-white text-xs text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all resize-none"
                    placeholder="보통의 노력이 드는 태스크를 나열하세요."
                  />
                </div>

                {/* Hard Rule */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-satisfaction bg-satisfaction/10 px-2.5 py-0.5 rounded-md border border-satisfaction/20">★★★ 어려움 (상) 기준 예시</span>
                  </div>
                  <textarea
                    rows={2}
                    value={tempRules.hardExample}
                    onChange={(e) => setTempRules({ ...tempRules, hardExample: e.target.value })}
                    className="w-full p-3 rounded-xl border border-milktea bg-white text-xs text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all resize-none"
                    placeholder="고도로 몰입하거나 에너지가 드는 태스크를 나열하세요."
                  />
                </div>
              </div>

              {/* Danger Zone */}
              <div className="border-t border-red-100 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-red-500 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-red-500" /> 데이터 초기화
                  </h4>
                  <p className="text-[11px] text-red-400/80 mt-0.5">투두 및 펫 성장에 대한 모든 정보가 삭제됩니다.</p>
                </div>
                <button
                  onClick={handleReset}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    confirmReset
                      ? 'bg-red-650 text-white hover:bg-red-700 shadow-sm'
                      : 'bg-red-50 border border-red-100 text-red-500 hover:bg-red-100/50'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {confirmReset ? '진짜 초기화할게요!' : '전체 리셋'}
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-cream-light border-t border-milktea/30 px-6 py-4 flex items-center justify-end gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl font-bold hover:bg-cream-dark/50 text-slate-500 hover:text-[#4A4540] transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2 rounded-xl bg-gradient-to-tr from-matcha to-matcha-dark text-white font-bold transition-all shadow-soft flex items-center gap-1.5"
              >
                설정 저장
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
