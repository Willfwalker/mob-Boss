export type ActionType = 'PASS' | 'KNIFE' | 'SHIELD' | 'SHARE' | 'GUN';

export interface Player {
  id: string;
  name: string;
  money: number;
  isAlive: boolean;
}

export interface GameAction {
  playerId: string;
  actionType: ActionType;
  targetId?: string;
  amount?: number;
}

export interface RoundResult {
  deaths: {
    playerId: string;
    killers: string[];
    gunKill: boolean;
  }[];
  moneyTransfers: {
    fromId: string;
    toId: string;
    amount: number;
  }[];
}

export type GamePhase = 'SETUP' | 'PLAYING' | 'DISCUSSION' | 'GAME_OVER';

export interface GameState {
  players: Player[];
  currentRound: number;
  phase: GamePhase;
  currentPlayerIndex: number;
  actions: GameAction[];
  roundResults: RoundResult | null;
  winner: Player | null;
}
