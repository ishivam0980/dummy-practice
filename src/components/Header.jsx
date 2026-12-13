import React from 'react'

function Header() {

    //create useState for dark mode toggle and implement its functionality

    function toggleTheme(){

    }
  return (

    <div className="main-header text-amber-300">
    <div className="title">
    <h1>React Playground</h1>
    </div>
   <div className="sub-heading">
    Practice. Build. Learn.
    
   </div>
   <div className="btn">
    <button onClick={toggleTheme} className='btn bg-amber-950' >Dark Mode Toggle</button>
   </div>
    </div>
  )
}

export default Header
