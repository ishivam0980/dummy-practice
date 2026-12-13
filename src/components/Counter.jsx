import React from 'react'
import {useState} from 'react'
import {counterColorClasses, themeClasses} from './colorClasses.js'

function Counter({theme,counterColor}) {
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
        <div className={`counter ${themeClasses[theme]}`}>{counter}</div>
       <div className="controls" >
            <button className={`decrement-btn ${counterColorClasses[counterColor]}`} onClick={()=>handleChange(-1)}>- Decrement</button>
            <button className={`reset-btn ${counterColorClasses[counterColor]}`} onClick={()=>handleChange(0)}>Reset</button>
            <button className={`increment-btn ${counterColorClasses[counterColor]}`} onClick={()=>handleChange(1)}>+ Increment</button>
        </div>
    </div>
  )
}

export default Counter
