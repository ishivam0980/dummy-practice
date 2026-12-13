import React from 'react'
import Header from './components/Header.jsx'
import Counter from './components/Counter.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import MessageBox from './components/MessageBox.jsx'
import {useState} from 'react'
function App() {
  const[theme,setTheme]=useState("light");
  const [counterColor,setCounterColor]=useState("blue");

  function toggleTheme(){
    console.log('theme changed')
    setTheme(prev=>prev=="dark"?"light":"dark");
  }

  return (
    <div>
      <Header theme={theme} toggleTheme={toggleTheme}/>
      <Counter theme={theme} counterColor={counterColor}/>
      <ThemeToggle theme={theme} counterColor={counterColor} setCounterColor={setCounterColor}/>
      <MessageBox theme={theme}/>
    </div>
  )
}

export default App
