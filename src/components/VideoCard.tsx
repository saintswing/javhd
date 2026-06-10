import { Link } from "react-router-dom";
import { Video } from "../data/videos";

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Link
      to={`/video/${video.id}`}
      className="group block transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-video overflow-hidden rounded-lg bg-zinc-800">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
          {video.duration}
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
          <div className="h-12 w-12 rounded-full bg-red-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
            <svg
              className="h-6 w-6 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-red-500 transition-colors">
          {video.title}
        </h3>
        <p className="text-xs text-zinc-400">{video.views}</p>
      </div>
    </Link>
  );
}
