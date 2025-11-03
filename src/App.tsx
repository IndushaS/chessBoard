import React, {useState,useEffect} from 'react';
import Piece from './Piece'

export default function App(){
  type Cell = {row:number, col:number, piece:{color:string} | null};
  const [size, setSize] = useState(4);
  const [Board, setBoard] = useState<Cell[]>([]);

  useEffect(()=>{
    setBoard(Array.from({length:size*size}, (_,index)=>{ 
    const row = Math.floor(index / size);
    const col = index % size;
    
    let piece = null; 
    if (row < 2){piece = {color: "red"}}; 
    if (row >= size - 2){piece = {color: "grey"}}; 
    return { row, col, piece };
  
  }))
  },[size]);
  
  return(
    <div>
      <div style ={{display:"flex", alignItems:"center", gap:"10px"}}>
        <h2>Grid Size:</h2>
        <input value={size} onChange={(e)=> setSize(Number(e.target.value))}></input>

  
      </div>
       <br/>
     <div style={{display:"grid", gridTemplateColumns: `repeat(${size}, 1fr)`, gridTemplateRows: `repeat(${size},1fr)`, height: "80vmin", width:"80vmin"}}>
          {Board.map((cell,index)=>
            {
              return (<div key ={index} style={{ display: "flex", alignItems: "center", justifyContent:"center", backgroundColor: (cell.row+cell.col)%2 === 0?"black":"white"}}>
                {cell.piece && <Piece color={cell.piece?.color}/>}
              </div>);
            }
            
          )}
     </div>
      

  
    </div>
  );
}