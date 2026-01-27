import { Component, Input } from '@angular/core';
import { ICard, Value } from '@repo/utils';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
})
export class CardComponent {
  @Input({ required: true }) card!: ICard;

  isNumber(value: string): boolean {
    return !isNaN(Number(value));
  }

  isSkip(value: Value): boolean {
    return value === Value.skip;
  }
  isReverse(value: Value): boolean {
    return value === Value.reverse;
  }
  isDrawTwo(value: Value): boolean {
    return value === Value.drawTwo;
  }
  isWild(value: Value): boolean {
    return value === Value.wild;
  }

  isWildFour(value: Value): boolean {
    return value === Value.wildDrawFour;
  }
}
