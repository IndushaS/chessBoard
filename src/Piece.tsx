import React, {useState} from 'react';


export default function Piece({color = ""}){
    const[position,setPosition] = useState();

    return(<div style={{width:"50px", height:"50px", backgroundColor:color, borderRadius:"50%"}}></div>);
}