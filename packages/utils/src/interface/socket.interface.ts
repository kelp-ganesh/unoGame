import type {
  CardType,
  COLORS,
  OpponentType,
  PlayerType,
  UnoGameType,
  WaitingType,
} from "../index.js";

export type IJOIN_ROOM = {
  room_id: string;
};
export type ICREATE_ROOM = {
  room_name: string;
  max_size: number;
};
export type ISTART_GAME = {};

export type ICHANGE_CONTEXT_COLOR = {
  color: COLORS;
};

export interface ILOBBY_UPDATE {
  lobby: WaitingType[];
  player: PlayerType;
}

export interface IROUTE_GAMEPAGE {
  msg: string;
}

export interface IGAME_RESULT {
  state: UnoGameType;
  playerId: string;
}

export interface IGAME_STATE {
  chnageContextColors: boolean;
  allowchangeContextPlayerIndex: boolean;
  topCard?: CardType;
  roomName: string;
  playerName: string;
  direction: boolean;
  isMyturn: boolean;
  activeContext: COLORS;
  myCards: CardType[];
  opponents: OpponentType[];
  isUnoSaid: boolean;
  avatarId: string;
  isEnd: boolean;
}

//submited by player
export type SUBMIT_CARD = {
  card: CardType;
};

//drawnn by player
export type DRAW_CARD = {};

//response after submiting card
export type END_TURN = {
  players: PlayerType[];
  currentPlayerIndex: number;
  direction: 1 | -1;
  drawPile: CardType[];
  discardPile: CardType[];
  activeContext: string;
  pendingAction: { Type: "drawTwo" | "none" | "skip"; count: number };
};

export type DRAW_RESPONSE = {
  players: PlayerType[];
  drawPile: CardType[];
  pendingAction: { Type: "drawTwo" | "none" | "skip"; count: number };
};
