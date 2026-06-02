// 1. 개별 투두 아이템 구조
export interface Todo {
  id: string;
  title: string;
  stars: 1 | 2 | 3; // AI가 판정하여 부여한 난이도 스탬프
  isCompleted: boolean;
  createdAt: string;
}

// 2. 유저가 정의하는 난이도 판정 가이드라인 (Few-shot 룰셋)
export interface DifficultyRules {
  easyExample: string;   // ★ (하) 기준 예시
  mediumExample: string; // ★★ (중) 기준 예시
  hardExample: string;   // ★★★ (상) 기준 예시
}

// 3. 가챠로 획득할 보상 음식 아이템 구조
export interface FoodReward {
  id: string;
  name: string;
  emoji: string;
  satietyGain: number;      // 포만감 상승 수치
  satisfactionGain: number; // 만족감 상승 수치
}

// 4. 펫 진화 타입
export type EvolutionType = 'none' | 'dev' | 'fit' | 'art' | 'cozy';

// 5. 펫 상태 인터페이스
export interface PetState {
  name: string;
  level: 1 | 2 | 3; // 1: 알/아기슬라임, 2: 주니어패티, 3: 최종 진화형
  evolutionType: EvolutionType;
  satiety: number;     // 포만감 (0~100)
  satisfaction: number; // 만족감 (0~100)
}
