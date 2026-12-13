import {useState} from 'react'
import {themeClasses} from './colorClasses.js'

export default function MessageBox({theme}) {
    const [show,setShow]=useState(true)
    function handleShowHide(){
        
        setShow(prev=>!prev)
    }
  return (
    <div className={`main ${themeClasses[theme]}`}>
        <h1>Show/Hide Message</h1>
        <div className="message">{show?"Hello, React Learner!✋":""}</div>
        <button className="show-hide-btn" onClick={handleShowHide}>{show?"Hide":"Show"}</button>
    </div>
  )
}
