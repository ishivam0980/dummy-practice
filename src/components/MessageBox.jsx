import {useState} from 'react'
export default function MessageBox() {
    const [show,setShow]=useState(true)
    function handleShowHide(){
        setShow(prev=>!prev)
    }
  return (
    <div>
        <h1>Show/Hide Message</h1>
        <div className="message">{show?"Hello, React Learner!✋":""}</div>
        <button className="show-hide-btn" onClick={handleShowHide}>{show?"Hide":"Show"}</button>
    </div>
  )
}
