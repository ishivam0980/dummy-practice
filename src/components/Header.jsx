import {themeClasses} from './colorClasses.js'

function Header({theme, onToggleTheme}) {
  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-600/20">
          R
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
            Your creative workspace
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            React Playground
          </h1>
          <p className={`mt-1 text-sm ${themeClasses[theme].mutedText}`}>
            Practice. Build. Learn.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        className={`inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl px-4 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:self-auto ${themeClasses[theme].secondaryButton}`}
      >
        <span aria-hidden="true">{theme === 'dark' ? '☀' : '◐'}</span>
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </header>
  )
}

export default Header
