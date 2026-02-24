export default function Footer() {
  return (
    <footer className="bg-[#2B1E1A] text-white mt-28">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 px-6 py-16">
        <div>
          <h3 className="text-xl mb-3">Perk &amp; Co.</h3>
          <p className="opacity-80 text-sm">Where Friends Meet.</p>
          <p className="opacity-60 text-sm mt-4">
            Your third place, reimagined.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold">Explore</h4>
          <div className="flex flex-col gap-2 opacity-80 text-sm">
            <a href="#menu" className="hover:opacity-70 transition">
              Menu
            </a>
            <a href="#events" className="hover:opacity-70 transition">
              Events
            </a>
            <a href="#merch" className="hover:opacity-70 transition">
              Merch
            </a>
            <a href="#location" className="hover:opacity-70 transition">
              Location
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-semibold">Contact</h4>
          <p className="opacity-80 text-sm">hello@perkandco.com</p>
          <p className="opacity-80 text-sm">880-PERK-CO</p>
          <p className="opacity-60 text-sm mt-4">
            © {new Date().getFullYear()} Perk &amp; Co. (fictional portfolio brand)
          </p>
        </div>
      </div>
    </footer>
  );
}