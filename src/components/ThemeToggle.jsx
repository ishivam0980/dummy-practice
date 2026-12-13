
function ThemeToggle() {
    //create useState for theme change
    function handleToggle(theme){
        //handle theme toggle
    }

  return (
    <div className="main-theme">
            <button className="blue-theme" onClick={()=>handleToggle(blue)}>Blue</button>
            <button className="purple-theme" onClick={()=>handleToggle(purple)}>Purple</button>
            <button className="green-theme" onClick={()=>handleToggle(green)}>Green</button>
            <button className="orange-theme" onClick={()=>handleToggle(orange)}>Orange</button>
            <button className="pink-theme" onClick={()=>handleToggle(pink)}>Pink</button>
    </div>
  )
}

export default ThemeToggle
