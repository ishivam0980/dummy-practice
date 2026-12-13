import React from 'react'

function Header({theme,toggleTheme}) {

        function handleClick(){
        toggleTheme();
    }
  return (

    <div className={`main-header text-amber-300 bg-${theme}-300`}>
    <div className="title">
    <h1>React Playground</h1>
    </div>
   <div className="sub-heading">
    Practice. Build. Learn.
    
   </div>
   <div className="btn">
    <button onClick={handleClick} className='btn bg-amber-950' >Dark Mode Toggle</button>
   </div>
    </div>
  )
}

export default Header
