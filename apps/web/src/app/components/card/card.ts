import { Component, Input } from '@angular/core';
import type { CardType } from '@repo/utils';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
})
export class CardComponent {
  @Input({ required: true }) card!: CardType;

  isNumber(value: string): boolean {
    return !isNaN(Number(value));
  }
}
