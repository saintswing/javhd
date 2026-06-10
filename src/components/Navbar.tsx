import { Link } from "react-router-dom";
import { Search, Menu, User } from "lucide-react";
import { categories } from "../data/videos";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 bg-red-600 rounded flex items-center justify-center">
              <span className="text-white font-bold">V</span>
            </div>
            <span className="text-xl font-bold text-white">VideoHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {categories.slice(0, 5).map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase()}`}
                className="text-zinc-300 hover:text-white transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search videos..."
                className="w-64 bg-zinc-900 border border-zinc-700 rounded-full px-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            </div>
            <button className="md:hidden">
              <Menu className="h-6 w-6 text-white" />
            </button>
            <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700 transition-colors">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
