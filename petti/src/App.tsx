import { useEffect } from 'react';
import { usePettiStore } from './store/usePettiStore';
import { Header } from './components/Header';
import { SettingsModal } from './components/SettingsModal';
import { MainContainer } from './components/MainContainer';
import { LeftProductionZone } from './components/LeftProductionZone';
import { RightPetZone } from './components/RightPetZone';
import { AuthOverlay } from './components/AuthOverlay';

function App() {
  const { 
    decaySatiety, 
    isSettingsOpen, 
    setIsSettingsOpen, 
    user 
  } = usePettiStore();

  // 1. Fetch user specific data from LocalStorage on login
  useEffect(() => {
    if (!user) return;

    try {
      const userKey = `petti_user_data_${user.toLowerCase()}`;
      const storedData = localStorage.getItem(userKey);

      if (storedData) {
        const parsed = JSON.parse(storedData);
        
        // Ensure values match expected union types
        const validLevel = (parsed.petLevel === 1 || parsed.petLevel === 2 || parsed.petLevel === 3) 
          ? (parsed.petLevel as 1 | 2 | 3) 
          : 1;
        
        const validEvolutionType = ['none', 'dev', 'fit', 'art', 'cozy'].includes(parsed.petEvolutionType)
          ? parsed.petEvolutionType
          : 'none';

        usePettiStore.setState({
          todos: parsed.todos || [],
          petSatiety: parsed.petSatiety ?? 60,
          petSatisfaction: parsed.petSatisfaction ?? 10,
          petLevel: validLevel,
          petEvolutionType: validEvolutionType,
          petName: parsed.petName ?? '패티',
          petSpeech: parsed.petSpeech ?? '반갑다뀨! 🐾',
          rules: parsed.rules || {
            easyExample: "물 마시기, 가벼운 스트레칭, 방 환기하기, 이불 정리",
            mediumExample: "영어 단어 10개 외우기, 방 청소, 일기 쓰기, 독서 30분",
            hardExample: "알고리즘 문제 풀기, 헬스장 근력 운동 1시간, 기획서 작성 완료"
          },
          openaiApiKey: parsed.openaiApiKey ?? ''
        });
        console.log(`[Local Sync] Successfully loaded data for ${user}.`);
      } else {
        // Initialize fresh data for new user
        const currentStore = usePettiStore.getState();
        const initialData = {
          todos: [],
          petSatiety: 60,
          petSatisfaction: 10,
          petLevel: 1 as const,
          petEvolutionType: 'none' as const,
          petName: '패티',
          petSpeech: '안녕! 내 이름은 패티다뀨! 반갑다뀨! 🐾',
          rules: {
            easyExample: "물 마시기, 가벼운 스트레칭, 방 환기하기, 이불 정리",
            mediumExample: "영어 단어 10개 외우기, 방 청소, 일기 쓰기, 독서 30분",
            hardExample: "알고리즘 문제 풀기, 헬스장 근력 운동 1시간, 기획서 작성 완료"
          },
          openaiApiKey: currentStore.openaiApiKey || ''
        };
        
        usePettiStore.setState(initialData);
        localStorage.setItem(userKey, JSON.stringify(initialData));
        console.log(`[Local Sync] Initialized local profile for ${user}.`);
      }
    } catch (err) {
      console.error('[Local Sync] Failed to load local data:', err);
    }
  }, [user]);

  // 2. Save updates back to LocalStorage on local store changes
  useEffect(() => {
    if (!user) return;

    const unsubscribe = usePettiStore.subscribe((state) => {
      try {
        const userKey = `petti_user_data_${user.toLowerCase()}`;
        const dataToSave = {
          todos: state.todos,
          petSatiety: state.petSatiety,
          petSatisfaction: state.petSatisfaction,
          petLevel: state.petLevel,
          petEvolutionType: state.petEvolutionType,
          petName: state.petName,
          petSpeech: state.petSpeech,
          rules: state.rules,
          openaiApiKey: state.openaiApiKey
        };
        localStorage.setItem(userKey, JSON.stringify(dataToSave));
      } catch (err) {
        console.error('[Local Sync] Auto-save local data failed:', err);
      }
    });

    return () => unsubscribe();
  }, [user]);

  // 3. Background satiety decay: decreases by 1 point every 30 seconds
  useEffect(() => {
    if (!user) return; // Only decay when logged in

    const interval = setInterval(() => {
      decaySatiety();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [decaySatiety, user]);

  // 4. Auth gatekeeper overlay check
  if (!user) {
    return <AuthOverlay />;
  }

  return (
    <div className="flex flex-col min-h-screen relative text-[#4A4540] selection:bg-milktea-dark/35 selection:text-[#4A4540]">
      {/* Cozy Background Layer: Glowing warm ambient blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        {/* Soft Glowing Milk Tea Blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-milktea/25 blur-[100px] opacity-80 animate-blob-1" />
        {/* Glowing Soft Matcha Green Blob */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-matcha-light/40 blur-[120px] opacity-70 animate-blob-2" />
        {/* Glowing Soft Peach Accent Blob */}
        <div className="absolute top-[25%] right-[5%] w-[38vw] h-[38vw] rounded-full bg-accent-coral/10 blur-[90px] opacity-75 animate-blob-1" />
      </div>

      {/* Top Header bar */}
      <Header />

      {/* Main split viewport layout */}
      <MainContainer>
        <LeftProductionZone />
        <RightPetZone />
      </MainContainer>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
