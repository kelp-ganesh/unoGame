import type { COLORS, VALUE } from 'types';
import type { CardType } from 'types';
 

export class Card implements CardType {
  id: string;
  color: COLORS;
  value: VALUE;
  points: number;

  constructor(color: COLORS, value: VALUE, points: number,id:string) {
    this.color = color;
    this.value = value;
    this.points = points;
    this.id=id;
    
  }
}

