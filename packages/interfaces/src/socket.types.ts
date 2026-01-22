 
import type {COLORS} from '@repo/types';

export type IJOIN_ROOM ={
    
    room_id:string
}
export type ICREATE_ROOM=
{
     
    room_name:string,
    max_size:number,
}
export type  ISTART_GAME={
    
}

export type ICHANGE_CONTEXT_COLOR={
    color:COLORS,
}
 

export type opponent={
        id:string,
        name:string,
        cardCount:number,
        avatarUrl:string,
        isTurn:boolean,
        isUnoSaid:boolean
}
export type IGAME_STATE={
    roomName:string,
    playerName:string,
    direction:boolean,
    isMyturn:boolean,
    activeContext:COLORS,
    topCard:any,
    myCards:any,
    allowchangeContextPlayerIndex:boolean,
    opponents:opponent[],
    chnageContextColors:boolean,
    isUnoSaid:boolean,
    avatarId:string,
    isEnd:boolean
}

// export type IGAME_RESULT=
// {
//     score: number;
//     isWinner: boolean;
//     Userid: string;
//     Username: string;
//     socketId: string;
//     Hand: Card[];
//     isUnoSaid: boolean;
//     isReady: boolean;
//     index: number;
//     gameId: string;
//     avatarId: string;
// }


 

 

