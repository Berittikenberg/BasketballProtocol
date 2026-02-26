export type Player = {
  id: number;
  name: string;
  number: number;
  code: string;
  points: number;
  pointsHistory: { time: number; amount: number }[]; // History of points scored
  errors: { time: number; type?: string; freeThrows?: number }[]
  team: number;
  inGame: boolean; // Whether player is in the game (max 5 per team)
}