import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import VideoDetail from "@/pages/VideoDetail";
import Category from "@/pages/Category";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/video/:id" element={<VideoDetail />} />
            <Route path="/category/:name" element={<Category />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
