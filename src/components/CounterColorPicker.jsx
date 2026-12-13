
import {counterColorClasses, themeClasses} from './colorClasses.js'

function CounterColorPicker({counterColor, onColorChange, theme}) {
  return (
    <section className={`rounded-3xl p-6 sm:p-8 ${themeClasses[theme].surface}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-500">
        Make it yours
      </p>
      <h2 className="mt-2 text-xl font-bold tracking-tight">Counter color</h2>
      <p className={`mt-1 text-sm ${themeClasses[theme].mutedText}`}>
        Choose an accent for your counter.
      </p>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-3">
        {Object.entries(counterColorClasses).map(([color, styles]) => (
          <button
            key={color}
            type="button"
            onClick={() => onColorChange(color)}
            aria-label={`Set counter color to ${styles.label}`}
            aria-pressed={counterColor === color}
            className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              counterColor === color
                ? 'border-indigo-400 bg-indigo-50/60 ring-2 ring-indigo-200'
                : `border-transparent ${themeClasses[theme].subtleSurface}`
            }`}
          >
            <span className={`size-6 rounded-full shadow-sm ${styles.swatch}`} />
            <span className={`text-xs font-semibold capitalize ${
              counterColor === color ? 'text-indigo-700' : themeClasses[theme].mutedText
            }`}>
              {styles.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CounterColorPicker
