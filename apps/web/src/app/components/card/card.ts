import { Component, Input } from '@angular/core';
import type { Card } from 'game-logic';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
})
export class CardCompnent {
 @Input({required:true}) card!:Card;


 isNumber(value:string):boolean
{
  return !isNaN(Number(value));
}
}
