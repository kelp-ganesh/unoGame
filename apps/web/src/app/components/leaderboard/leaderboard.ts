import { Component, Input, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card, Player } from 'game-logic';
import { LeaderboardDataType } from '@repo/utils';
import { Spinner } from '../spinner/spinner';

@Component({
  selector: 'app-leaderboard',
  imports: [CommonModule, Spinner],
  templateUrl: './leaderboard.html',
})
export class LeaderboardComponent implements OnInit {
  constructor() {}
  @Input({ required: true }) players!: Player[];
  leaderboardData = signal<LeaderboardDataType[]>([]);
  isLoading = signal<boolean>(false);

  ngOnInit() {
    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
    }, 3000);

    this.processResults();
  }

  private processResults() {
    const results = this.players.map((player) => {
      const score = player.Hand.length === 0 ? 0 : calculateHandScore(player.Hand);
      console.log('from leaderborad' + score, player);
      return {
        ...player,
        score: score,
        isWinner: player.Hand.length === 0,
      };
    });
    results.sort((a, b) => a.score - b.score);

    this.leaderboardData.set(results);
  }

  exitGame() {
    window.location.href = '/lobby';
  }
}

export function calculateHandScore(hand: Card[]): number {
  return hand.reduce((total, card) => {
    if (!isNaN(Number(card.value))) {
      return total + card.points;
    }
    return total + card.points;
  }, 0);
}
