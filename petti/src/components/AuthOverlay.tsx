import React, { useState } from 'react';
import { usePettiStore } from '../store/usePettiStore';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, LogIn, UserPlus, AlertCircle } from 'lucide-react';

export const AuthOverlay: React.FC = () => {
  const setUser = usePettiStore((state) => state.setUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || loading) return;

    setLoading(true);
    setErrorMsg('');
    setInfoMsg('');

    // Simulate short network loading for premium micro-experience
    setTimeout(() => {
      try {
        const usersJson = localStorage.getItem('petti_registered_users');
        const users = usersJson ? JSON.parse(usersJson) : [];

        if (isSignUp) {
          const exists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
          if (exists) {
            setErrorMsg('이미 가입된 이메일 주소입니다.');
            setLoading(false);
            return;
          }

          const newUser = { email: email.toLowerCase(), password };
          localStorage.setItem('petti_registered_users', JSON.stringify([...users, newUser]));
          setInfoMsg('회원가입이 완료되었습니다! 로그인 탭으로 전환하여 로그인해 주세요.');
          setIsSignUp(false);
        } else {
          const foundUser = users.find(
            (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
          );

          if (foundUser) {
            setUser(foundUser.email);
          } else {
            setErrorMsg('이메일 또는 비밀번호가 일치하지 않습니다.');
          }
        }
      } catch (err) {
        console.error(err);
        setErrorMsg('로컬 저장소 접근 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-milktea-deep/35 backdrop-blur-md">
      {/* Background Blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-milktea/25 blur-[100px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-matcha-light/35 blur-[110px] opacity-50" />
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="max-w-md w-full glass-panel rounded-[32px] p-8 shadow-milky text-[#4A4540] relative border border-milktea/40 bg-white"
      >
        {/* Logo and Greeting */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-tr from-matcha to-matcha-dark rounded-2xl flex items-center justify-center shadow-soft mb-3">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-milktea-deep font-title m-0">petti (패티) 시작하기</h2>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            {isSignUp 
              ? '동료들과 함께할 계정을 만들어 달라뀨! 🐾' 
              : '할 일을 완료하고 소중한 펫을 함께 키워요! 🐾'
            }
          </p>
        </div>

        {/* Auth form */}
        <form onSubmit={handleAuth} className="space-y-4">
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-milktea-deep block">이메일 주소</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-milktea bg-white text-xs text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-milktea-deep block">비밀번호</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-milktea bg-white text-xs text-[#4A4540] focus:outline-none focus:border-matcha focus:ring-1 focus:ring-matcha transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Error / Info alerts */}
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-500 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="p-3 bg-matcha-light/60 border border-matcha/20 rounded-xl text-xs text-matcha-dark flex items-start gap-2">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-matcha" />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* Action button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-tr from-matcha to-matcha-dark text-white font-bold text-xs transition-all shadow-soft flex items-center justify-center gap-1.5 disabled:bg-cream-dark disabled:text-slate-400"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : isSignUp ? (
              <>
                <UserPlus className="w-4 h-4" /> 가입하기
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" /> 로그인
              </>
            )}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="mt-6 pt-4 border-t border-milktea/20 text-center">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setErrorMsg('');
              setInfoMsg('');
            }}
            className="text-xs font-bold text-slate-500 hover:text-matcha-dark transition-colors"
          >
            {isSignUp 
              ? '이미 계정이 있으신가요? 로그인하러 가기' 
              : '처음이신가요? 새로운 계정 만들기'
            }
          </button>
        </div>

        {/* Info text */}
        <p className="text-[9px] text-slate-400 text-center mt-4">
          * 계정 및 펫 육성 데이터는 브라우저 로컬 저장소(LocalStorage)에 안전하게 저장됩니다.<br />
          * 서버 없이 구동되어 데이터를 완전히 오프라인 상태에서도 안전하게 보호합니다.
        </p>
      </motion.div>
    </div>

  );
};
