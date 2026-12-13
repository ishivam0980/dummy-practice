
import {themeClasses} from './colorClasses.js'

function ThemeToggle({setCounterColor,theme}) {
 function handleToggle(newColor){
    console.log("counter color changed")
    setCounterColor(()=>newColor);
 }
  return (
    <div className={`main-theme ${themeClasses[theme]}`}>
            <button className="blue-theme" onClick={()=>handleToggle("blue")}>Blue</button>
            <button className="purple-theme" onClick={()=>handleToggle("purple")}>Purple</button>
            <button className="green-theme" onClick={()=>handleToggle("green")}>Green</button>
            <button className="orange-theme" onClick={()=>handleToggle("orange")}>Orange</button>
            <button className="pink-theme" onClick={()=>handleToggle("pink")}>Pink</button>
    </div>
  )
}

export default ThemeToggle
