import {useState} from 'react'
import Header from './components/Header.jsx'
import Counter from './components/Counter.jsx'
import CounterColorPicker from './components/CounterColorPicker.jsx'
import MessageBox from './components/MessageBox.jsx'
import {themeClasses} from './components/colorClasses.js'

function App() {
  const [theme, setTheme] = useState('light')
  const [counterColor, setCounterColor] = useState('blue')

  function toggleTheme(){
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses[theme].page}`}>
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
          <Counter theme={theme} counterColor={counterColor} />
          <CounterColorPicker
            theme={theme}
            counterColor={counterColor}
            onColorChange={setCounterColor}
          />
          <MessageBox theme={theme} />
        </main>
        <footer className={`mt-8 text-center text-sm ${themeClasses[theme].mutedText}`}>
          A little space to practice, build, and learn.
        </footer>
      </div>
    </div>
  )
}

export default App
