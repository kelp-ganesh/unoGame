import type { CardType,COLORS,VALUE } from '@repo/utils';
 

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

