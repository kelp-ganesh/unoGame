import { Card, Player, UnoGame, Waiting } from 'game-logic';
import { COLORS, OpponentType } from '@repo/utils';

export interface ILOBBY_UPDATE {
  lobby: Waiting[];
  player: Player;
}

export interface IROUTE_GAMEPAGE {
  msg: string;
}

export interface IGAME_RESULT {
  state: UnoGame;
  playerId: string;
}

export interface IGAME_STATE {
  chnageContextColors: boolean;
  allowchangeContextPlayerIndex: boolean;
  topCard: Card;
  roomName: string;
  playerName: string;
  direction: boolean;
  isMyturn: boolean;
  activeContext: COLORS;
  myCards: Card;
  opponents: OpponentType[];
  isUnoSaid: boolean;
  avatarId: string;
  isEnd: boolean;
}
