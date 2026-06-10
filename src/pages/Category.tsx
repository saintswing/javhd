import { useParams } from "react-router-dom";
import { VideoCard } from "../components/VideoCard";
import { videos, categories } from "../data/videos";

export default function Category() {
  const { name } = useParams();
  const categoryName = name ? name.charAt(0).toUpperCase() + name.slice(1) : "All";
  
  const filteredVideos = categoryName === "All" 
    ? videos 
    : videos.filter(v => v.category === categoryName);

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{categoryName}</h1>
          <p className="text-zinc-400">
            Browse all {categoryName.toLowerCase()} videos
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 mb-8">
          {categories.map((category) => (
            <a
              key={category}
              href={`/category/${category.toLowerCase()}`}
              className={`whitespace-nowrap rounded-full px-6 py-2 text-sm font-medium transition-colors ${
                category === categoryName
                  ? "bg-red-600 text-white"
                  : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              {category}
            </a>
          ))}
        </div>

        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-zinc-400 text-lg">No videos found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}
