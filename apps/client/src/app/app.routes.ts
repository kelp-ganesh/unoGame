import { Routes } from '@angular/router';
import { LandingComponent } from './landingpage/landing.js';
import { SignupComponent } from './identity/signup/signup.js';
import { SigninComponent } from './identity/signin/signin.js';
import { GameRoomComponent } from './game/game-dashboard/game.js';
import { LobbyComponent } from './lobbypage/lobby.js';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'signin',
    component: SigninComponent,
  },
  {
    path: 'game',
    component: GameRoomComponent,
  },
  {
    path: 'lobby',
    component: LobbyComponent,
  },
];
