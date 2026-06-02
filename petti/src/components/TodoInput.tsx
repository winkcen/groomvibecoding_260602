import React, { useState } from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { Plus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TodoInput: React.FC = () => {
  const [title, setTitle] = useState('');
  const { addTodoWithAI, isAiLoading } = usePettiStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isAiLoading) return;
    
    const taskTitle = title;
    setTitle('');
    await addTodoWithAI(taskTitle);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative flex items-center">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isAiLoading}
          placeholder={isAiLoading ? "AI가 난이도를 분석하고 있어요..." : "새로운 할 일을 입력해 봐라뀨... ✨"}
          className={`w-full pl-5 pr-14 py-3.5 rounded-full border bg-white text-[#4A4540] font-medium shadow-soft transition-all placeholder:text-slate-400 focus:outline-none focus:ring-1 ${
            isAiLoading
              ? 'border-matcha/30 bg-matcha-light/20 cursor-not-allowed select-none text-slate-400'
              : 'border-milktea hover:border-milktea-dark/70 focus:border-matcha focus:ring-matcha'
          }`}
        />

        {/* Loading Spinner or Add button */}
        <div className="absolute right-2.5">
          <AnimatePresence mode="wait">
            {isAiLoading ? (
              <motion.div
                key="loader"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="w-9 h-9 rounded-full bg-matcha-light border border-matcha/20 flex items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                >
                  <Sparkles className="w-4 h-4 text-matcha-dark" />
                </motion.div>
              </motion.div>
            ) : (
              <motion.button
                key="button"
                type="submit"
                disabled={!title.trim()}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: title.trim() ? 1 : 0.4 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-satiety to-satisfaction text-white flex items-center justify-center transition-all disabled:cursor-not-allowed disabled:bg-cream-dark disabled:text-slate-400 shadow-md shadow-satiety/25"
              >
                <Plus className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Sparkle Dot Loading Animation */}
      <AnimatePresence>
        {isAiLoading && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute left-4 -bottom-6 flex items-center gap-1.5 text-[10px] text-matcha-dark font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-matcha opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-matcha-dark"></span>
            </span>
            <span>가이드라인과 비교해서 난이도를 책정하고 있어요...</span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>

  );
};
