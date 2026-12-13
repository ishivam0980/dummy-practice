import {useState} from 'react'
import {themeClasses} from './colorClasses.js'

export default function MessageBox({theme}) {
  const [showMessage, setShowMessage] = useState(true)

  return (
    <section className={`rounded-3xl p-6 sm:p-8 lg:col-span-2 ${themeClasses[theme].surface}`}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-500">
            Quick interaction
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight">A message for you</h2>
          <p className={`mt-1 text-sm ${themeClasses[theme].mutedText}`}>
            Show or hide your welcome message.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowMessage((visible) => !visible)}
          aria-expanded={showMessage}
          className={`min-h-11 rounded-xl px-5 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${themeClasses[theme].secondaryButton}`}
        >
          {showMessage ? 'Hide message' : 'Show message'}
        </button>
      </div>
      <div
        aria-live="polite"
        className={`mt-5 rounded-2xl p-5 text-base font-medium ${
          showMessage
            ? 'bg-indigo-50 text-indigo-950'
            : `${themeClasses[theme].subtleSurface} ${themeClasses[theme].mutedText}`
        }`}
      >
        {showMessage ? 'Hello, React learner! Keep experimenting.' : 'Your message is hidden.'}
      </div>
    </section>
  )
}
