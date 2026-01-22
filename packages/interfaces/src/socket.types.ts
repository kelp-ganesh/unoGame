 
import type constTypes = require("./const.types")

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
    color:constTypes.COLORS,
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
    activeContext:constTypes.COLORS,
    topCard:any,
    myCards:any,
    allowchangeContextPlayerIndex:boolean,
    opponents:opponent[],
    chnageContextColors:boolean,
    isUnoSaid:boolean,
    avatarId:string,
    isEnd:boolean
}


 

 

