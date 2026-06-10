export interface Video {
  id: number;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
}

export const videos: Video[] = [
  {
    id: 1,
    title: "Video Title 1",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=225&fit=crop",
    duration: "12:34",
    views: "1.2M views",
    category: "Action",
  },
  {
    id: 2,
    title: "Video Title 2",
    thumbnail: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?w=400&h=225&fit=crop",
    duration: "08:45",
    views: "890K views",
    category: "Comedy",
  },
  {
    id: 3,
    title: "Video Title 3",
    thumbnail: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=225&fit=crop",
    duration: "15:22",
    views: "2.1M views",
    category: "Drama",
  },
  {
    id: 4,
    title: "Video Title 4",
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=225&fit=crop",
    duration: "06:18",
    views: "560K views",
    category: "Horror",
  },
  {
    id: 5,
    title: "Video Title 5",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=225&fit=crop",
    duration: "10:05",
    views: "1.5M views",
    category: "Sci-Fi",
  },
  {
    id: 6,
    title: "Video Title 6",
    thumbnail: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=225&fit=crop",
    duration: "18:30",
    views: "3.2M views",
    category: "Action",
  },
  {
    id: 7,
    title: "Video Title 7",
    thumbnail: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=225&fit=crop",
    duration: "09:15",
    views: "780K views",
    category: "Comedy",
  },
  {
    id: 8,
    title: "Video Title 8",
    thumbnail: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=225&fit=crop",
    duration: "13:40",
    views: "1.8M views",
    category: "Drama",
  },
];

export const categories = [
  "All",
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Sci-Fi",
  "Romance",
  "Thriller",
];
