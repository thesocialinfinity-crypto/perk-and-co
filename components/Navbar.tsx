export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 backdrop-blur-md shadow-sm px-5 py-3">
          <a href="#top" className="text-base font-semibold tracking-wide">
            Perk &amp; Co.
          </a>

          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:opacity-70 transition">
              About
            </a>
            <a href="#menu" className="hover:opacity-70 transition">
              Menu
            </a>
            <a href="#events" className="hover:opacity-70 transition">
              Events
            </a>
            <a href="#location" className="hover:opacity-70 transition">
              Location
            </a>
          </nav>

          <a
            href="#menu"
            className="text-sm font-semibold px-4 py-2 rounded-full bg-black/5 hover:bg-black/10 transition"
          >
            View Menu
          </a>
        </div>
      </div>
    </header>
  );
}