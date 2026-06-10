import { Link } from "react-router-dom";
import { VideoCard } from "../components/VideoCard";
import { videos, categories } from "../data/videos";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop"
          alt="Hero"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 container mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Discover Amazing Videos
          </h1>
          <p className="text-lg text-zinc-300 mb-6 max-w-2xl">
            Browse thousands of videos across all genres. Find your next favorite video today.
          </p>
          <Link
            to="/category/all"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3 text-white font-semibold hover:bg-red-700 transition-colors"
          >
            Browse All
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="flex gap-4 overflow-x-auto pb-4">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
              className="whitespace-nowrap rounded-full border border-zinc-700 bg-zinc-900 px-6 py-2 text-sm text-white hover:border-red-600 hover:bg-red-600 transition-colors"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">Trending Videos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  );
}
