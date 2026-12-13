import {useState} from 'react'
import {counterColorClasses, themeClasses} from './colorClasses.js'

function Counter({theme, counterColor}) {
  const [counter, setCounter] = useState(0)
  const currentColor = counterColorClasses[counterColor]

  return (
    <section className={`rounded-3xl p-6 sm:p-8 ${themeClasses[theme].surface}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-500">
            Interactive
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight">Counter</h2>
          <p className={`mt-1 text-sm ${themeClasses[theme].mutedText}`}>
            Use the controls to change the value.
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${currentColor.display}`}>
          {counterColor}
        </span>
      </div>

      <div
        aria-live="polite"
        className={`mt-7 grid min-h-44 place-items-center rounded-2xl text-7xl font-bold tracking-tight ring-1 ring-inset sm:min-h-52 ${currentColor.display}`}
      >
        {counter}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setCounter((value) => value - 1)}
          className={`min-h-12 rounded-xl px-3 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${themeClasses[theme].secondaryButton}`}
        >
          − Decrement
        </button>
        <button
          type="button"
          onClick={() => setCounter(0)}
          className={`min-h-12 rounded-xl px-3 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${themeClasses[theme].secondaryButton}`}
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => setCounter((value) => value + 1)}
          className={`min-h-12 rounded-xl px-3 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${currentColor.button}`}
        >
          + Increment
        </button>
      </div>
    </section>
  )
}

export default Counter
