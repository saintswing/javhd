export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Company</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Careers</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Press</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Help</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Help Center</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Contact</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Privacy</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Terms</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Cookies</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Twitter</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">Instagram</a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white text-sm">YouTube</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-800 text-center">
          <p className="text-zinc-500 text-sm">
            © 2024 VideoHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
