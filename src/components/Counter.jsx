import React from 'react'
import {useState} from 'react'

function Counter() {
    const [counter,setCounter]=useState(0);
    function handleChange(change){
        if(change===0){
            setCounter(prev=>0);
        }else if(change===-1){
            setCounter(prev=>prev-1)
        }
        else{
            setCounter(prev=>prev+1)
        }
    }
  return (
    <div className='main'>
        <div className="counter">{counter}</div>
        <div className="controls">
            <button className="decrement-btn" onClick={()=>handleChange(-1)}>- Decrement</button>
            <button className="reset-btn" onClick={()=>handleChange(0)}>Reset</button>
            <button className="increment-btn" onClick={()=>handleChange(1)}>+ Increment</button>
        </div>
    </div>
  )
}

export default Counter
