import { useParams } from "react-router-dom";
import { VideoCard } from "../components/VideoCard";
import { videos } from "../data/videos";
import { Play, Heart, Share2, Bookmark } from "lucide-react";

export default function VideoDetail() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === parseInt(id || "0"));
  const relatedVideos = videos.filter((v) => v.id !== video?.id).slice(0, 4);

  if (!video) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <p className="text-white">Video not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-video bg-zinc-900 rounded-lg overflow-hidden mb-6">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <button className="h-20 w-20 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors">
                  <Play className="h-10 w-10 text-white ml-1" />
                </button>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 rounded px-3 py-1 text-white text-sm">
                {video.duration}
              </div>
            </div>

            <h1 className="text-2xl font-bold text-white mb-4">{video.title}</h1>

            <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-6 border-b border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-zinc-700 flex items-center justify-center">
                  <span className="text-white font-semibold">C</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Channel Name</p>
                  <p className="text-zinc-400 text-sm">1.2M subscribers</p>
                </div>
                <button className="ml-4 rounded-full bg-white px-6 py-2 text-black font-semibold hover:bg-zinc-200 transition-colors">
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 transition-colors">
                  <Heart className="h-5 w-5" />
                  <span>Like</span>
                </button>
                <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span>Share</span>
                </button>
                <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 transition-colors">
                  <Bookmark className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-lg p-4">
              <div className="flex items-center gap-2 text-white text-sm mb-2">
                <span className="font-semibold">{video.views}</span>
                <span className="text-zinc-500">•</span>
                <span>2 days ago</span>
              </div>
              <p className="text-zinc-300">
                This is a placeholder description for the video. In a real application, this
                would contain detailed information about the video content.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Related Videos</h3>
            <div className="space-y-4">
              {relatedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
