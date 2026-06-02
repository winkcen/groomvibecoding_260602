import React, { useState } from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { 
  CheckCircle2, 
  ClipboardList, 
  ListFilter, 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  CalendarDays
} from 'lucide-react';

export const LeftProductionZone: React.FC = () => {
  const { todos, selectedDate, setSelectedDate } = usePettiStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [isMonthView, setIsMonthView] = useState(false);

  // Month navigation state
  const [navDate, setNavDate] = useState(new Date(selectedDate));

  const handleMonthChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(navDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setNavDate(newDate);
  };

  // Helper: Format date as YYYY-MM-DD
  const formatDateString = (year: number, month: number, date: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
  };

  // Helper: Get days in a month (padded with previous month)
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay(); // 0 is Sunday
    
    const days = [];
    
    // Previous month padding
    const prevMonthLastDate = new Date(year, month, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const prevYear = month === 0 ? year - 1 : year;
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevDate = prevMonthLastDate - i;
      days.push({
        dateStr: formatDateString(prevYear, prevMonth, prevDate),
        dayNum: prevDate,
        isCurrentMonth: false
      });
    }

    // Current month days
    const lastDate = new Date(year, month + 1, 0).getDate();
    for (let i = 1; i <= lastDate; i++) {
      days.push({
        dateStr: formatDateString(year, month, i),
        dayNum: i,
        isCurrentMonth: true
      });
    }
    
    return days;
  };

  // Helper: Get week days surrounding selectedDate
  const getWeekDays = (selectedStr: string) => {
    const baseDate = new Date(selectedStr);
    const dayOfWeek = baseDate.getDay();
    const sunday = new Date(baseDate);
    sunday.setDate(baseDate.getDate() - dayOfWeek);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      days.push({
        dateStr: formatDateString(d.getFullYear(), d.getMonth(), d.getDate()),
        dayNum: d.getDate(),
        dayName: ['일', '월', '화', '수', '목', '금', '토'][i]
      });
    }
    return days;
  };

  // Check task statuses for a specific date
  const getDateStatus = (dateStr: string) => {
    const dayTodos = todos.filter(t => t.createdAt.startsWith(dateStr));
    if (dayTodos.length === 0) return 'none';
    const activeCount = dayTodos.filter(t => !t.isCompleted).length;
    if (activeCount === 0) return 'completed';
    return 'active';
  };

  const currentMonthDays = getDaysInMonth(navDate);
  const currentWeekDays = getWeekDays(selectedDate);

  // Todo calculations for the currently selected date
  const completedCount = todos.filter((t) => t.isCompleted && t.createdAt.startsWith(selectedDate)).length;
  const totalCount = todos.filter((t) => t.createdAt.startsWith(selectedDate)).length;

  const filteredTodos = todos.filter((todo) => {
    const isSameDate = todo.createdAt.startsWith(selectedDate);
    if (!isSameDate) return false;

    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  const getWeekDayColorClass = (dayName: string) => {
    if (dayName === '일') return 'text-red-400/90';
    if (dayName === '토') return 'text-blue-400/90';
    return 'text-slate-400';
  };

  return (
    <div className="glass-panel rounded-[32px] p-5 md:p-6 shadow-milky flex flex-col h-[calc(100vh-140px)] min-h-[600px] overflow-hidden select-none">
      {/* Title Header */}
      <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-milktea/30">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-matcha-light/60 rounded-xl flex items-center justify-center text-matcha-dark border border-matcha/20">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-milktea-deep m-0">할 일 대시보드</h2>
            <p className="text-[10px] text-slate-500 mt-0.5">포만감과 만족감을 위해 할 일을 완료하자뀨! 🌱</p>
          </div>
        </div>

        {/* Selected Day Progress Badge */}
        <div className="text-right">
          <span className="text-[10px] font-bold text-matcha-dark bg-matcha-light/60 border border-matcha/20 px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedCount} / {totalCount} 완료
          </span>
        </div>
      </div>

      {/* Cozy Welcome & Daily Progress Card */}
      <div className="bg-gradient-to-tr from-cream-light to-milktea-light border border-milktea/40 p-4 rounded-2xl mb-4 shadow-soft">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h3 className="text-xs font-bold text-milktea-deep">주인님, 오늘도 반갑다뀨! 🐾</h3>
            <p className="text-[10px] text-slate-500">오늘 할 일을 함께 멋지게 클리어해봐요!</p>
          </div>
          <div className="text-right flex items-center gap-1">
            <span className="text-sm font-black text-matcha-dark">{totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%</span>
          </div>
        </div>
        {/* Bubbly Progress Bar */}
        <div className="w-full h-3 bg-cream-dark/60 rounded-full overflow-hidden p-[2.5px] border border-milktea/20">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-matcha to-matcha-dark transition-all duration-500 ease-out"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* 2. Interactive Calendar Component */}
      <div className="bg-cream-light/40 border border-milktea/30 rounded-2xl p-3.5 mb-4 shadow-soft">
        {/* Calendar Controller Header */}
        <div className="flex items-center justify-between mb-3 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-milktea-deep">
            <CalendarIcon className="w-3.5 h-3.5 text-matcha" />
            <span>
              {isMonthView 
                ? `${navDate.getFullYear()}년 ${navDate.getMonth() + 1}월` 
                : `${new Date(selectedDate).getFullYear()}년 ${new Date(selectedDate).getMonth() + 1}월`
              }
            </span>
          </div>

          {/* View Toggles & Month arrow navigations */}
          <div className="flex items-center gap-2">
            {isMonthView && (
              <div className="flex items-center gap-0.5 mr-2">
                <button 
                  onClick={() => handleMonthChange('prev')} 
                  className="w-5 h-5 rounded-md hover:bg-cream-dark/50 flex items-center justify-center text-slate-500 hover:text-milktea-deep transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => handleMonthChange('next')} 
                  className="w-5 h-5 rounded-md hover:bg-cream-dark/50 flex items-center justify-center text-slate-500 hover:text-milktea-deep transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <button
              onClick={() => {
                setIsMonthView(!isMonthView);
                setNavDate(new Date(selectedDate));
              }}
              className="px-2.5 py-1 rounded-lg border border-milktea/40 text-[9px] font-bold text-milktea-deep bg-white hover:bg-cream-light hover:border-milktea-dark/40 hover:text-matcha-deep transition-all flex items-center gap-1"
            >
              <CalendarDays className="w-3 h-3" />
              {isMonthView ? '주간 보기' : '월간 보기'}
            </button>
          </div>
        </div>

        {/* Calendar View Area */}
        {isMonthView ? (
          /* A. MONTH VIEW GRID */
          <div className="space-y-1.5">
            {/* Weekdays Labels */}
            <div className="grid grid-cols-7 text-[10px] text-center font-bold text-slate-400 mb-1">
              {['일', '월', '화', '수', '목', '금', '토'].map((w, idx) => (
                <span key={w} className={idx === 0 ? 'text-red-400/90' : idx === 6 ? 'text-blue-400/90' : ''}>{w}</span>
              ))}
            </div>
            
            {/* Days Cells Grid */}
            <div className="grid grid-cols-7 gap-1">
              {currentMonthDays.map((day) => {
                const isSelected = day.dateStr === selectedDate;
                const status = getDateStatus(day.dateStr);

                return (
                  <button
                    key={day.dateStr}
                    onClick={() => {
                      setSelectedDate(day.dateStr);
                    }}
                    className={`h-8 rounded-lg flex flex-col items-center justify-center relative transition-all ${
                      isSelected
                        ? 'bg-gradient-to-tr from-matcha to-matcha-dark text-white font-bold shadow-soft scale-105'
                        : day.isCurrentMonth
                          ? 'hover:bg-cream-light/60 text-[#4A4540] font-medium'
                          : 'text-slate-350 text-xs opacity-40'
                    }`}
                  >
                    <span className="text-[10px]">{day.dayNum}</span>
                    
                    {/* Status Dot */}
                    {status !== 'none' && (
                      <span className={`w-1 h-1 rounded-full absolute bottom-1 ${
                        isSelected 
                          ? 'bg-white' 
                          : status === 'completed' 
                            ? 'bg-matcha shadow-sm' 
                            : 'bg-satiety'
                      }`} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* B. WEEK STRIP VIEW */
          <div className="grid grid-cols-7 gap-1.5">
            {currentWeekDays.map((day) => {
              const isSelected = day.dateStr === selectedDate;
              const status = getDateStatus(day.dateStr);

              return (
                <button
                  key={day.dateStr}
                  onClick={() => setSelectedDate(day.dateStr)}
                  className={`py-1.5 rounded-xl flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-gradient-to-tr from-matcha to-matcha-dark text-white font-bold shadow-soft scale-105'
                      : 'bg-white hover:bg-cream-light border border-milktea/20 text-[#4A4540] shadow-sm'
                  }`}
                >
                  <span className={`text-[9px] font-bold ${isSelected ? 'text-white' : getWeekDayColorClass(day.dayName)}`}>
                    {day.dayName}
                  </span>
                  <span className="text-xs font-bold mt-0.5">{day.dayNum}</span>
                  
                  {/* Status Dot */}
                  {status !== 'none' && (
                    <span className={`w-1.5 h-1.5 rounded-full mt-1 ${
                      isSelected 
                        ? 'bg-white' 
                        : status === 'completed' 
                          ? 'bg-matcha' 
                          : 'bg-satiety'
                    }`} />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Todo Input Area */}
      <div className="mb-4">
        <TodoInput />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 select-none">
          <ListFilter className="w-3.5 h-3.5 text-matcha" />
          <span className="font-bold text-milktea-deep">
            {new Date(selectedDate).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })} 목록
          </span>
        </div>
        <div className="flex bg-cream-dark/40 border border-milktea/35 p-0.5 rounded-xl gap-0.5">
          {(['all', 'active', 'completed'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all capitalize ${
                filter === type
                  ? 'bg-gradient-to-tr from-matcha to-matcha-dark text-white shadow-sm'
                  : 'text-slate-500 hover:bg-white/50 hover:text-milktea-deep'
              }`}
            >
              {type === 'all' ? '전체' : type === 'active' ? '진행 중' : '완료됨'}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Todo List */}
      <div className="flex-1 overflow-y-auto pr-1">
        <TodoList todos={filteredTodos} />
      </div>
    </div>
  );
};

