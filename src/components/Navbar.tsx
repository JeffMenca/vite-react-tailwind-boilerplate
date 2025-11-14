import { Link } from "react-router-dom";
import { useTheme } from "../app/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between bg-white px-6 py-3 shadow dark:bg-gray-800 dark:shadow-gray-700">
      <h1 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
        vite-react-tailwind-jeffmenca-boilerplate
      </h1>

      <div className="flex items-center gap-4">
        <nav className="flex gap-4 text-sm text-gray-700 dark:text-gray-300">
          <Link to="/" className="hover:text-blue-500 dark:hover:text-blue-400">
            Dashboard
          </Link>
        </nav>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
