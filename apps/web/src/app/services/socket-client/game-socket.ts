import { inject, Inject, Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IGAME_RESULT, ILOBBY_UPDATE, IROUTE_GAMEPAGE } from './socket.interface';
import { IGAME_STATE } from 'interfaces';
import { Card } from 'game-logic';
 

@Injectable({
  providedIn: 'root',
})
export class GameSocket {
  private routerLink = inject(Router);
  constructor(
    private socket: Socket,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  // Helper method to get token from localStorage
  private getTokenFromStorage(): string | null {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }

    try {
      const token = localStorage.getItem('authToken');
      // console.log("Token from localStorage:", token);
      return token;
    } catch (error) {
      console.error('Error reading auth token from localStorage:', error);
    }
    return null;
  }

  connect(): boolean {
    const token = this.getTokenFromStorage();

    if (token) {
      this.socket.ioSocket.auth = { token };
      this.socket.connect();

      return true;
    } else {
      return true;
    }
  }

  lobbyInit(): void {
    this.socket.emit('LOBBY_INIT', {});
  }

  // std events
  // emit(event: string, data?: any): void {
  //   this.socket.emit(event, data);
  // }

  // on(event: string): Observable<any> {
  //   return this.socket.fromEvent(event);
  // }

  onLobbyUpdate(lobby_update: string): Observable<ILOBBY_UPDATE> {
    return this.socket.fromEvent<ILOBBY_UPDATE>(lobby_update);
  }
  onRouteToGame(ROUTE_GAMEPAGE: string): Observable<IROUTE_GAMEPAGE> {
    return this.socket.fromEvent<IROUTE_GAMEPAGE>(ROUTE_GAMEPAGE);
  }

  onGameResult(GAME_RESULT: string): Observable<IGAME_RESULT> {
    return this.socket.fromEvent<IGAME_RESULT>(GAME_RESULT);
  }

  onGameState(GAME_STATE: string): Observable<{state:IGAME_STATE}> {
    return this.socket.fromEvent<{state:IGAME_STATE}>(GAME_STATE);
  }

  joinRoom(room_Id: string) {
    this.socket.emit('JOIN_ROOM', { room_id: room_Id });
  }

  createRoom(room_Name: string, max_Players: number) {
    this.socket.emit('CREATE_ROOM', { room_name: room_Name, max_size: max_Players });
  }

  startGame() {
    this.socket.emit('START_GAME', {});
  }

  disconnect() {
    this.socket.disconnect();
  }

  submitCard(card: Card) {
    this.socket.emit('submitToDiscardedPile', {card:card});
  }

  drawCard() {
    this.socket.emit('getFromDrawnPile', {});
  }

  timeExceed() {
    this.socket.emit('time_exceeded');
  }
  //when user route to /game page game state should be shared

  onChallenge() {
    this.socket.emit('challenge_player');
  }

  onUno() {
    this.socket.emit('Uno_said');
  }

  gameInit() {
    this.socket.emit('GAME_INIT');
  }

  submitColor(color: string) {
    this.socket.emit('CHANGE_CONTEXT_COLOR', { color: color });
  }

  gameEnds() {
    this.socket.emit('GET_LEADERBOARD_DATA');
  }
}
