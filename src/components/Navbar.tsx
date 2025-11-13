import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-3 shadow">
      <h1 className="text-lg font-semibold text-blue-600">
        vite-react-tailwind-jeffmenca-boilerplate
      </h1>

      <nav className="flex gap-4 text-sm text-gray-700">
        <Link to="/" className="hover:text-blue-500">
          Dashboard
        </Link>
      </nav>
    </header>
  );
}
