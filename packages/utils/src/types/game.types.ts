import type { COLORS, VALUE } from "./const.types.js";

export type CardType = {
  id: string;
  color: COLORS;
  value: VALUE;
  points: number;
};

export type DeckType = {
  cards: CardType[];
};

export type UnoGameType = {
  name: string;
  id: string;
  players: PlayerType[];
  drawPile: CardType[];
  discardPile: CardType[];
  currentPlayerIndex: number;
  direction: 1 | -1;
  activeContext: COLORS;
  pendingAction: { Type: "drawTwo" | "none" | "skip"; count: number };
  cardDrawn: boolean;
  drawnCard: CardType | undefined;
  allowchangeContextPlayerIndex: number;
  isEnd: boolean;
};

export type PlayerType = {
  Userid: string;
  Username: string;
  socketId: string;
  Hand: CardType[];
  isUnoSaid: boolean;
  isReady: boolean;
  index: number;
  gameId: string;
  avatarId: string;
};

export type WaitingType = {
  id: string;
  name: string;
  players: PlayerType[];
  max_size: number;
};

export type OpponentType = {
  id: string;
  name: string;
  cardCount: number;
  avatarUrl: string;
  isTurn: boolean;
  isUnoSaid: boolean;
};

export type LeaderboardDataType = {
  Userid: string;
  Username: string;
  socketId: string;
  Hand: CardType[];
  isUnoSaid: boolean;
  isReady: boolean;
  index: number;
  gameId: string;
  avatarId: string;
  score: number;
  isWinner: boolean;
};