import React from 'react';
import type { Todo } from '../types';
import { usePettiStore } from '../store/usePettiStore';
import { Trash2, Check, Star, Footprints } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TodoListProps {
  todos: Todo[];
}

export const TodoList: React.FC<TodoListProps> = ({ todos }) => {
  const { toggleTodo, deleteTodo } = usePettiStore();

  const getDifficultyBadge = (stars: 1 | 2 | 3) => {
    switch (stars) {
      case 1:
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 bg-cream-dark/60 border border-milktea/40 select-none">
            <Star className="w-3 h-3 fill-slate-400 stroke-slate-400" />
            쉬움
          </span>
        );
      case 2:
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-satiety bg-satiety/10 border border-satiety/20 select-none shadow-sm">
            <div className="flex gap-px">
              <Star className="w-3 h-3 fill-satiety stroke-satiety" />
              <Star className="w-3 h-3 fill-satiety stroke-satiety" />
            </div>
            보통
          </span>
        );
      case 3:
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-satisfaction bg-satisfaction/10 border border-satisfaction/20 select-none shadow-sm">
            <div className="flex gap-px">
              <Star className="w-3 h-3 fill-satisfaction stroke-satisfaction" />
              <Star className="w-3 h-3 fill-satisfaction stroke-satisfaction" />
              <Star className="w-3 h-3 fill-satisfaction stroke-satisfaction" />
            </div>
            어려움
          </span>
        );
    }
  };

  const getFoodText = (stars: 1 | 2 | 3) => {
    if (stars === 1) return '🍪 비스킷';
    if (stars === 2) return '🥪 샌드위치';
    return '🥩 스테이크';
  };

  const formatTodoTime = (createdAtStr: string) => {
    const d = new Date(createdAtStr);
    const hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? '오후' : '오전';
    const displayHours = hours % 12 || 12;
    return `오늘 등록 • ${ampm} ${displayHours}:${minutes}`;
  };

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
        <div className="w-14 h-14 bg-cream-dark/50 border border-milktea/40 rounded-full flex items-center justify-center text-milktea-deep">
          <Footprints className="w-6 h-6 animate-pulse text-matcha" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#4A4540] font-title">아직 등록된 할 일이 없다뀨!</p>
          <p className="text-[11px] text-slate-400 mt-1">위에 새로운 할 일을 입력하고 등록 버튼을 눌러보세요.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 pb-4">
      <AnimatePresence initial={false}>
        {todos.map((todo) => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            layout
            className={`group flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all duration-300 ${
              todo.isCompleted
                ? 'bg-cream-dark/25 border border-milktea/25 opacity-55 shadow-none'
                : 'bg-white hover:bg-cream-light/40 border border-milktea/35 shadow-soft hover:shadow-premium'
            }`}
          >
            <div className="flex items-center gap-4 flex-1 min-w-0">
              {/* Circular checkbox */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
                  todo.isCompleted
                    ? 'bg-gradient-to-tr from-matcha to-matcha-dark border-matcha text-white shadow-sm'
                    : 'border-milktea bg-white hover:border-matcha/50 hover:bg-cream-light'
                }`}
              >
                {todo.isCompleted && (
                  <motion.div
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3.5px]" />
                  </motion.div>
                )}
              </button>

              {/* Todo Title & Subtext details */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-semibold truncate ${
                    todo.isCompleted
                      ? 'line-through text-slate-400'
                      : 'text-[#4A4540] font-sans'
                  }`}
                >
                  {todo.title}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 select-none font-sans">
                  <span>{getFoodText(todo.stars)} 지급</span>
                  <span>•</span>
                  <span>{formatTodoTime(todo.createdAt)}</span>
                </p>
              </div>
            </div>

            {/* Badges and Actions */}
            <div className="flex items-center gap-3.5 ml-4">
              {getDifficultyBadge(todo.stars)}

              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all"
                title="삭제"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

