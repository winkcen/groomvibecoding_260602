import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Todo, DifficultyRules, FoodReward, EvolutionType } from '../types';

interface PettiState {
  todos: Todo[];
  petSatiety: number;
  petSatisfaction: number;
  petLevel: 1 | 2 | 3;
  petEvolutionType: EvolutionType;
  petName: string;
  rules: DifficultyRules;
  lastDrawnFood: FoodReward | null;
  isAiLoading: boolean;
  openaiApiKey: string;
  petSpeech: string;

  setRules: (newRules: DifficultyRules) => void;
  setOpenaiApiKey: (key: string) => void;
  setPetName: (name: string) => void;
  addTodoWithAI: (title: string) => Promise<void>;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  clearLastFood: () => void;
  decaySatiety: () => void;
  evolvePet: () => void;
  resetAll: () => void;
  setPetSpeech: (msg: string) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  user: any | null;
  setUser: (user: any) => void;
}

const FOOD_REWARDS: Record<number, FoodReward> = {
  1: { id: 'r1', name: '바삭한 비스킷', emoji: '🍪', satietyGain: 20, satisfactionGain: 2 },
  2: { id: 'r2', name: '호밀 샌드위치', emoji: '🥪', satietyGain: 15, satisfactionGain: 10 },
  3: { id: 'r3', name: '토마하크 스테이크', emoji: '🥩', satietyGain: 8, satisfactionGain: 32 } // 만족감 특화
};

// Cute pet reactions fallback dict based on evolution type
const DEFAULT_SPEECH: Record<string, string[]> = {
  idle: [
    "오늘 할 일은 뭐가 있나뀨? 🐾",
    "열심히 할 일 완료하구 맛있는 가챠 뽑아줘! 🍪",
    "포만감이랑 만족감 게이지를 잘 관리해달라뀨! ✨",
    "놀아줘! 뒹굴뒹굴... 💤",
    "만족감이 100%가 되면 내가 어떤 모습으로 변할까?"
  ],
  satiety_low: [
    "배고파서 기운이 없다뀨... 꼬르륵 😿",
    "맛있는 밥... 밥을 달라뀨... 🥪",
    "포만감 바가 다 줄어들면 펫이 슬퍼해요! 얼른 밥줘!"
  ],
  level3_dev: [
    "컴파일 완료! 오늘도 멋지게 버그를 잡았구냥! 💻",
    "깃 푸시 완료! 난 개발하는 코딩냥이다뀨! 🐾",
    "스테이크는 역시 코딩하면서 먹어야 제맛! 🥩"
  ],
  level3_fit: [
    "오운완! 근육이 뿜뿜 솟아난다 멍! 🏋️‍♂️",
    "스쿼트 한 세트 더 어떠냐 멍? 댕댕 파워! 🐾",
    "단백질 보충을 위해 맛난 고기 최고댕! 🥩"
  ],
  level3_art: [
    "내 붓 끝에서 예술이 피어난다뀨! 바니바니! 🎨",
    "새로운 명작을 완성했어! 이쁜 색감 최고! 🐰",
    "달콤한 간식을 먹으면 아이디어가 마구 솟아나뀨!"
  ],
  level3_cozy: [
    "아늑한 이불 속이 최고다뀨... 곰이곰이 🐻",
    "인생은 흘러가는 것... 그냥 조금 쉴래 💤",
    "마이쩡... 역시 먹고 자는게 제일 조아 🥪"
  ]
};

// Help helper to evaluate level 3 evolution based on todo history
const determineEvolution = (todos: Todo[]): EvolutionType => {
  const devKeywords = ['개발', '코딩', '공부', '알고리즘', '컴퓨터', 'git', 'github', '프로젝트', '과제', '코드', '프로그래밍', 'react', 'typescript'];
  const fitKeywords = ['운동', '헬스', '러닝', '산책', '스쿼트', '푸쉬업', '홈트', '요가', '필라테스', '자전거', '조깅', '스트레칭'];
  const artKeywords = ['그림', '그리기', '디자인', '피아노', '노래', '작곡', '연습', '글쓰기', '독서', '책', '음악', '미술', '드로잉'];

  let devCount = 0;
  let fitCount = 0;
  let artCount = 0;

  todos.forEach((todo) => {
    if (!todo.isCompleted) return;
    const title = todo.title.toLowerCase();
    if (devKeywords.some(kw => title.includes(kw))) devCount++;
    if (fitKeywords.some(kw => title.includes(kw))) fitCount++;
    if (artKeywords.some(kw => title.includes(kw))) artCount++;
  });

  const max = Math.max(devCount, fitCount, artCount);
  if (max === 0) return 'cozy'; // default
  if (max === devCount) return 'dev';
  if (max === fitCount) return 'fit';
  if (max === artCount) return 'art';
  return 'cozy';
};

export const usePettiStore = create<PettiState>()(
  persist(
    (set, get) => ({
      todos: [],
      petSatiety: 60,
      petSatisfaction: 10,
      petLevel: 1,
      petEvolutionType: 'none',
      petName: '패티',
      rules: {
        easyExample: "물 마시기, 가벼운 스트레칭, 방 환기하기, 이불 정리",
        mediumExample: "영어 단어 10개 외우기, 방 청소, 일기 쓰기, 독서 30분",
        hardExample: "알고리즘 문제 풀기, 헬스장 근력 운동 1시간, 기획서 작성 완료"
      },
      lastDrawnFood: null,
      isAiLoading: false,
      openaiApiKey: '',
      petSpeech: '안녕! 내 이름은 패티다뀨! 반갑다뀨! 🐾',
      isSettingsOpen: false,
      selectedDate: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'),
      user: null,

      setRules: (newRules) => set({ rules: newRules }),
      setOpenaiApiKey: (key) => set({ openaiApiKey: key }),
      setPetName: (name) => set({ petName: name }),
      setIsSettingsOpen: (open) => set({ isSettingsOpen: open }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setUser: (user) => set({ user }),

      addTodoWithAI: async (title) => {
        set({ isAiLoading: true });
        const { rules, openaiApiKey } = get();

        let assignedStars: 1 | 2 | 3 = 2;
        let aiReason = '';

        if (openaiApiKey && openaiApiKey.trim() !== '') {
          try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openaiApiKey}`
              },
              body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                  {
                    role: 'system',
                    content: `You are an AI difficulty judge for the todo app 'petti' (패티).
You evaluate tasks on a scale of 1 to 3 stars based on custom rules provided by the user.

Classification Rules:
- 1 Star (Easy/Daily routine): ${rules.easyExample}
- 2 Stars (Medium/Moderate effort): ${rules.mediumExample}
- 3 Stars (Hard/High impact or deep work): ${rules.hardExample}

Respond ONLY in valid JSON format. Do not write markdown blocks like \`\`\`json. Return a single object with the keys "stars" (integer: 1, 2, or 3) and "reason" (short explanation in Korean under 20 characters).
Example: {"stars": 1, "reason": "가벼운 일상 태스크"}`
                  },
                  {
                    role: 'user',
                    content: `Evaluate the difficulty of this todo title: "${title}"`
                  }
                ],
                temperature: 0.3,
                max_tokens: 80
              })
            });

            if (!response.ok) {
              throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            const text = data.choices[0]?.message?.content?.trim() || '';
            
            // Extract JSON even if LLM added markdown formatting
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(cleanText);
            
            if (parsed.stars === 1 || parsed.stars === 2 || parsed.stars === 3) {
              assignedStars = parsed.stars;
            }
            aiReason = parsed.reason || '';
          } catch (e) {
            console.error("OpenAI API call failed, falling back to local analyzer", e);
            // Fallback to local evaluation
            assignedStars = getLocalDifficulty(title);
            aiReason = "로컬 AI 판정";
          }
        } else {
          // Local evaluation mockup (smart parsing)
          await new Promise((resolve) => setTimeout(resolve, 800)); // micro-animation delay
          assignedStars = getLocalDifficulty(title);
          aiReason = "가이드라인 기반 분류";
        }

        console.log(`[AI Judge] Title: "${title}" | Stars: ${assignedStars} | Reason: ${aiReason}`);

        const now = new Date();
        const timePart = now.toTimeString().split(' ')[0]; // HH:MM:SS
        const formattedCreatedAt = `${get().selectedDate}T${timePart}.000Z`;

        set((state) => {
          const newTodo: Todo = {
            id: crypto.randomUUID(),
            title,
            stars: assignedStars,
            isCompleted: false,
            createdAt: formattedCreatedAt
          };
          
          // Pet comments on the new todo
          let speech = '';
          if (assignedStars === 1) {
            speech = `★ 난이도 판정! "${title}"(은)는 쉬운 일이다뀨! 얼른 깨자!`;
          } else if (assignedStars === 2) {
            speech = `★★ 난이도 판정! "${title}"(은)는 해볼 만한 도전이다뀨! 화이팅!`;
          } else {
            speech = `★★★ 난이도 판정! "${title}"(은)는 엄청 중대한 임무다뀨! 🥩를 위해 힘내자!`;
          }

          return {
            todos: [...state.todos, newTodo],
            isAiLoading: false,
            petSpeech: speech
          };
        });
      },

      toggleTodo: (id) => set((state) => {
        let satietyChange = 0;
        let satisfactionChange = 0;
        let drawnFood: FoodReward | null = null;
        let targetTodo: Todo | null = null;

        const updatedTodos = state.todos.map((todo) => {
          if (todo.id === id) {
            const nextState = !todo.isCompleted;
            const reward = FOOD_REWARDS[todo.stars];
            targetTodo = todo;
            
            if (nextState) {
              drawnFood = reward;
              satietyChange = reward.satietyGain;
              satisfactionChange = reward.satisfactionGain;
            } else {
              satietyChange = -reward.satietyGain;
              satisfactionChange = -reward.satisfactionGain;
            }
            return { ...todo, isCompleted: nextState };
          }
          return todo;
        });

        // Setup speech reaction
        let nextSpeech = state.petSpeech;
        if (drawnFood && targetTodo) {
          const food: FoodReward = drawnFood;
          const todoItem: Todo = targetTodo;
          
          // If OpenAI is set up, we could call it asynchronously, but to keep toggle instant, 
          // we set a cheerful speech bubble based on food and pet personality
          const emoji = food.emoji;
          const foodName = food.name;
          
          if (state.petLevel === 3) {
            const type = state.petEvolutionType;
            if (type === 'dev') {
              nextSpeech = `우와! ${todoItem.title} 끝났냥! ${emoji} 먹었으니 코딩 파워 게이지 100% 상승!`;
            } else if (type === 'fit') {
              nextSpeech = `득근 득근! ${todoItem.title} 오운완 멍! 덤벨 대신 ${emoji} 폭풍 흡입!`;
            } else if (type === 'art') {
              nextSpeech = `예술적 영감 대폭발! ${todoItem.title} 끝내고 그린 맛나는 ${emoji}! 🐰🎨`;
            } else {
              nextSpeech = `역시 맛있는 ${emoji} 먹고 이불 속에서 뒹굴거리는게 최고의 아늑함이다뀨~ 🐻💤`;
            }
          } else {
            nextSpeech = `와앙! ${foodName}${emoji} 맛있다뀨! 냠냠쩝쩝... 포만감 +${food.satietyGain}, 만족감 +${food.satisfactionGain}!`;
          }
        }

        return {
          todos: updatedTodos,
          lastDrawnFood: drawnFood || state.lastDrawnFood,
          petSatiety: Math.min(100, Math.max(0, state.petSatiety + satietyChange)),
          petSatisfaction: Math.min(100, Math.max(0, state.petSatisfaction + satisfactionChange)),
          petSpeech: nextSpeech
        };
      }),

      deleteTodo: (id) => set((state) => ({
        todos: state.todos.filter(t => t.id !== id)
      })),

      clearLastFood: () => set({ lastDrawnFood: null }),

      decaySatiety: () => set((state) => {
        const nextSatiety = Math.max(0, state.petSatiety - 1);
        let nextSpeech = state.petSpeech;
        
        // If satiety falls below 20, trigger alert dialogue
        if (nextSatiety <= 20 && state.petSatiety > 20) {
          const lowSpeeches = DEFAULT_SPEECH.satiety_low;
          nextSpeech = lowSpeeches[Math.floor(Math.random() * lowSpeeches.length)];
        } else if (nextSatiety === 0 && state.petSatiety > 0) {
          nextSpeech = "앗... 너무 배고파서 쓰러지기 일보직전이다뀨... 🦴";
        } else if (Math.random() < 0.05) {
          // Occasionally speak normal dialogues
          const type = state.petLevel === 3 ? `level3_${state.petEvolutionType}` : 'idle';
          const speeches = DEFAULT_SPEECH[type] || DEFAULT_SPEECH.idle;
          nextSpeech = speeches[Math.floor(Math.random() * speeches.length)];
        }

        return {
          petSatiety: nextSatiety,
          petSpeech: nextSpeech
        };
      }),

      evolvePet: () => set((state) => {
        if (state.petSatisfaction < 100) return {};
        
        let nextLevel = state.petLevel;
        let nextType = state.petEvolutionType;
        let speech = '';

        if (state.petLevel === 1) {
          nextLevel = 2;
          speech = `쿠구구구... 몸에서 빛이 난다뀨! 주니어 패티로 진화했다뀨! 🌟 귀가 쫑긋 솟아났어!`;
        } else if (state.petLevel === 2) {
          nextLevel = 3;
          nextType = determineEvolution(state.todos);
          
          if (nextType === 'dev') {
            speech = `🌟 진화 완료! 🌟 코딩냥이 패티가 되었다뀨! 맥북과 안경을 얻었다뀨! 💻🐾`;
          } else if (nextType === 'fit') {
            speech = `🌟 진화 완료! 🌟 헬스댕이 패티가 되었다뀨! 오운완 덤벨 가자 멍! 🏋️‍♂️🐾`;
          } else if (nextType === 'art') {
            speech = `🌟 진화 완료! 🌟 아티스트바니 패티가 되었다뀨! 예술가의 붓을 쥐었다뀨! 🐰🎨`;
          } else {
            speech = `🌟 진화 완료! 🌟 포근곰이 패티가 되었다뀨! 아늑한 이불 속에 탑승했다뀨! 🐻💤`;
          }
        }

        return {
          petLevel: nextLevel,
          petEvolutionType: nextType,
          petSatisfaction: 0, // Reset satisfaction to start next stage
          petSpeech: speech
        };
      }),

      setPetSpeech: (msg) => set({ petSpeech: msg }),

      resetAll: () => set({
        todos: [],
        petSatiety: 60,
        petSatisfaction: 10,
        petLevel: 1,
        petEvolutionType: 'none',
        petName: '패티',
        lastDrawnFood: null,
        isAiLoading: false,
        petSpeech: '새롭게 리셋되었다뀨! 반갑다뀨! 🐾',
        isSettingsOpen: false,
        selectedDate: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0')
      })
    }),
    { name: 'petti-todo-gamification-storage' }
  )
);

// Helper for local difficulty judgment fallback based on input keywords
function getLocalDifficulty(title: string): 1 | 2 | 3 {
  const normalized = title.toLowerCase();
  
  // Hard keywords (Stars: 3)
  const hardKeywords = [
    '알고리즘', '코딩', '프로그래밍', '개발', '배포', '서버', 'db', '데이터베이스',
    '공부', '강의', '시험', '과제', '기획', '디자인', '러닝', '운동', '피트니스', 
    '헬스', 'pt', '공부하기', '학습', '프로젝트', 'ppt', '발표', '면접', '작성', 
    '회의', '미팅', '공식', '구현', '작곡', '그림그리기', '디자인하기', '스터디'
  ];
  
  // Easy keywords (Stars: 1)
  const easyKeywords = [
    '물', '스트레칭', '환기', '양치', '일어나기', '수분', '영양제', '비타민',
    '눈뜨기', '약', '정리', '쓰레기', '분리수거', '이불', '인사', '샤워', '세수',
    '세탁', '빨래', '안부', '기지개'
  ];

  if (hardKeywords.some(kw => normalized.includes(kw))) {
    return 3;
  }
  if (easyKeywords.some(kw => normalized.includes(kw))) {
    return 1;
  }
  
  return 2; // Default to medium
}
