const MENU = [
  {
    title: "How You Brewin’ Latte",
    desc: "Espresso, warm cream, and subtle vanilla.",
    note: "Most ordered",
    image: "/images/menu/how-you-brewin-latte.jpg",
  },
  {
    title: "Pivot Blend",
    desc: "Our signature house roast.",
    note: "House",
    image: "/images/menu/pivot-blend.jpg",
  },
  {
    title: "Oh. My. Cold Brew",
    desc: "Slow steeped. Bold finish.",
    note: "Iced",
    image: "/images/menu/oh-my-cold-brew.jpg",
  },
  {
    title: "Tribeca Turkey Melt",
    desc: "Elevated café comfort.",
    note: "Savory",
    image: "/images/menu/tribeca-turkey-melt.jpg",
  },
  {
    title: "Sage Honey Cappuccino",
    desc: "Soft aromatic sweetness.",
    note: "Seasonal",
    image: "/images/menu/sage-honey-cappuccino.jpg",
  },
  {
    title: "Plum Mocha",
    desc: "Chocolate richness with subtle fruit depth.",
    note: "Fan fave",
    image: "/images/menu/plum-mocha.jpg",
  },
];

const EVENTS = [
  { title: "Open Mic Nights", detail: "Wednesdays • 7PM" },
  { title: "Trivia Thursdays", detail: "Thursdays • 6:30PM" },
  { title: "Acoustic Sundays", detail: "Sundays • 10AM" },
  { title: "Private Rentals", detail: "Evenings • By inquiry" },
];

/**
 * Fixed “Pinterest-ish” grid:
 * - Snaps to a fixed row height grid
 * - Tiles can span rows/cols (but still aligned)
 */
const MOMENTS: Array<{ image: string; span: string }> = [
  { image: "/images/moments/moment-1.jpg", span: "md:col-span-2 md:row-span-2" },
  { image: "/images/moments/moment-2.jpg", span: "md:col-span-2 md:row-span-1" },
  { image: "/images/moments/moment-3.jpg", span: "md:col-span-1 md:row-span-1" },
  { image: "/images/moments/moment-4.jpg", span: "md:col-span-1 md:row-span-1" },
  { image: "/images/moments/moment-5.jpg", span: "md:col-span-2 md:row-span-2" },
  { image: "/images/moments/moment-6.jpg", span: "md:col-span-2 md:row-span-1" },
];

const ASSETS = {
  heroBg: "/images/hero/hero.jpg",
  aboutBg: "/images/backgrounds/beans-paper.jpg",
  aboutCollage1: "/images/about/collage-1.jpg",
  aboutCollage2: "/images/about/collage-2.jpg",
  experienceCollage1: "/images/experience/experience-1.jpg",
  experienceCollage2: "/images/experience/experience-2.jpg",
  merchBg: "/images/backgrounds/merch-bg.jpg",
  locationBg: "/images/backgrounds/location-bg.jpg",
};

export default function Home() {
  return (
    <main id="top">
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center text-white band vignette"
        style={{
          backgroundImage: `url(${ASSETS.heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 px-6 pt-28 pb-24">
          <p className="kicker mb-5">Perk &amp; Co. Coffee House</p>

          <h1 className="text-5xl md:text-7xl mb-6 tracking-wide">
            Where Friends Meet.
          </h1>

          <p className="max-w-2xl mx-auto opacity-90 mb-10 leading-relaxed">
            A modern coffeehouse rooted in nostalgia, built for conversation,
            connection, and your daily ritual.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a className="btn-primary" href="#menu">
              Order Ahead
            </a>
            <a className="btn-outline" href="#menu">
              View Menu
            </a>
          </div>
        </div>

        {/* soft bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-[#F4EFEA] to-transparent pointer-events-none" />
      </section>

      {/* “PIN-STYLE” OVERLAP CARD */}
      <section className="overlap-up px-6">
        <div className="container-max">
          <div
            className="rounded-[34px] p-6 md:p-10"
            style={{
              backgroundImage: `linear-gradient(rgba(244,239,234,.92), rgba(244,239,234,.92)), url(${ASSETS.aboutBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 30px 80px rgba(0,0,0,.18)",
              border: "1px solid rgba(43,30,26,.10)",
            }}
          >
            <div className="paper-card overflow-hidden rounded-[28px]">
              <div className="grid lg:grid-cols-2">
                {/* left collage */}
                <div className="relative p-6 md:p-10">
                  <div className="relative">
                    <img
                      alt="Coffee pour"
                      src={ASSETS.aboutCollage1}
                      className="collage-image"
                    />
                    <img
                      alt="Cafe table"
                      src={ASSETS.aboutCollage2}
                      className="collage-image absolute -bottom-10 -right-6 w-44 md:w-56 rotate-2 hidden sm:block"
                    />
                  </div>

                  <div className="mt-10 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#C46A2D] text-white font-semibold">
                      P
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold">Your Third Place</p>
                      <p className="opacity-70">Not home. Not work. The in-between.</p>
                    </div>
                  </div>
                </div>

                {/* right story */}
                <div id="about" className="scroll-mt-nav p-6 md:p-10 lg:p-12">
                  <p className="text-xs tracking-[0.22em] uppercase opacity-60 mb-4">
                    The Story
                  </p>
                  <h2 className="text-4xl md:text-5xl mb-5">More Than Coffee.</h2>
                  <p className="opacity-80 leading-relaxed">
                    Perk &amp; Co. was built on a simple idea - the best moments happen
                    in between. Between meetings. Between classes. Between chapters.
                    <br />
                    <br />
                    We’re here for the conversations that matter.
                  </p>

                  <div className="mt-10 h-8 checker-divider rounded-xl opacity-70" />

                  <div className="mt-10 grid sm:grid-cols-3 gap-4">
                    {[
                      { title: "Warm + Moody", desc: "Cinematic lighting, soft shadows." },
                      { title: "Nostalgia, Not Replica", desc: "A wink, not a reenactment." },
                      { title: "Designed for Connection", desc: "Tables that invite staying." },
                    ].map((f) => (
                      <div
                        key={f.title}
                        className="rounded-2xl border border-black/10 bg-white/60 p-4"
                      >
                        <p className="font-semibold">{f.title}</p>
                        <p className="text-sm opacity-70 mt-1">{f.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex gap-3 flex-wrap">
                    <a href="#moments" className="btn-primary">
                      Our Café Moments
                    </a>
                    <a
                      href="#location"
                      className="px-6 py-3 rounded-full border border-black/15 hover:bg-black/5 transition font-semibold"
                    >
                      Find Us
                    </a>
                  </div>
                </div>
              </div>

              <div className="h-10 stripe-divider opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* MENU (MOVED ABOVE MOMENTS) */}
      <section id="menu" className="scroll-mt-nav section-padding">
        <div className="container-max">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.22em] uppercase opacity-60 mb-4">
              Signature Picks
            </p>
            <h2 className="text-4xl md:text-5xl">The Favorites.</h2>
          </div>

          {/* Fixed card sizing:
              - consistent image area via aspect ratio
              - consistent content spacing
              - equal heights via flex + h-full
          */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white/80 backdrop-blur border border-black/10 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-white/85 backdrop-blur border border-black/10">
                    {item.note}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="opacity-70 text-sm mt-3 leading-relaxed">
                    {item.desc}
                  </p>

                  <button className="mt-auto w-full px-5 py-3 rounded-2xl bg-[#2B1E1A] text-white font-semibold hover:opacity-90 transition">
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR CAFÉ MOMENTS - FIXED GRID (wide + aligned) */}
      <section id="moments" className="scroll-mt-nav section-padding">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-6xl">Our Café Moments.</h2>

            <p className="opacity-75 max-w-3xl mx-auto mt-4 leading-relaxed">
              If you grew up on that “coffee shop as a second living room” energy,
              you get it. The inside jokes, the familiar faces, the seat everyone
              claims (yes… the orange one), and the way a random Tuesday can feel like
              an episode you’ll rewatch forever.
            </p>
          </div>

          <div className="rounded-[32px] border border-black/10 bg-white/55 backdrop-blur p-5 md:p-7 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6 auto-rows-[170px] md:auto-rows-[190px]">
              {MOMENTS.map((m, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-[22px] border border-black/10 bg-white shadow-sm hover:shadow-xl transition group ${m.span}`}
                >
                  <div className="absolute top-3 left-3 z-20 h-2.5 w-2.5 rounded-full bg-[#C46A2D]" />
                  <img
                    src={m.image}
                    alt=""
                    className="h-full w-full object-cover group-hover:scale-[1.02] transition duration-500"
                  />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-black/5" />
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
              <p className="text-sm opacity-60">Pinned moments from inside Perk &amp; Co.</p>
              <a
                href="#events"
                className="px-5 py-2.5 rounded-full border border-black/15 hover:bg-black/5 transition font-semibold text-sm"
              >
                See what’s on →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="scroll-mt-nav relative band">
        <div className="bg-[#2B1E1A] text-white">
          <div className="container-max section-padding">
            <div className="text-center mb-12">
              <p className="kicker mb-4">Community</p>
              <h2 className="text-4xl md:text-5xl mb-4">Pull Up a Chair.</h2>
              <p className="opacity-80 max-w-2xl mx-auto">
                Open mics, trivia, acoustic sets - and a cozy corner for your next
                private gathering.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {EVENTS.map((e) => (
                <div
                  key={e.title}
                  className="rounded-2xl border border-white/20 p-7 hover:bg-[#C46A2D] hover:border-[#C46A2D] transition"
                >
                  <p className="font-semibold">{e.title}</p>
                  <p className="text-sm opacity-80 mt-2">{e.detail}</p>
                </div>
              ))}
            </div>

            <a href="#" className="mt-12 inline-flex items-center justify-center btn-primary">
              See Upcoming Events
            </a>
          </div>
        </div>

        {/* floating light card */}
        <div className="-mt-20 px-6 pb-28">
          <div className="container-max">
            <div className="paper-card rounded-[28px] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-8 md:p-12">
                  <p className="text-xs tracking-[0.22em] uppercase opacity-60 mb-4">
                    The Experience
                  </p>
                  <h3 className="text-3xl md:text-4xl mb-4">
                    Designed to Feel Like a Scene.
                  </h3>
                  <p className="opacity-75 leading-relaxed">
                    Warm. Moody. Layered. Cinematic. A place that invites the
                    “stay a while” moment - even if you only came for your usual.
                  </p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-4">
                    {[
                      { t: "Soft Lighting", d: "Film-like warmth, golden tones." },
                      { t: "Table Variety", d: "Solo corners + group tables." },
                      { t: "Weekend Energy", d: "Live moments, not loud." },
                      { t: "Neighborhood Feel", d: "Urban but welcoming." },
                    ].map((x) => (
                      <div
                        key={x.t}
                        className="rounded-2xl bg-white border border-black/10 p-4"
                      >
                        <p className="font-semibold">{x.t}</p>
                        <p className="text-sm opacity-70 mt-1">{x.d}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative p-8 md:p-12">
                  <img
                    alt="Friends at a cafe"
                    src={ASSETS.experienceCollage1}
                    className="collage-image"
                  />
                  <img
                    alt="Coffee closeup"
                    src={ASSETS.experienceCollage2}
                    className="collage-image absolute -bottom-10 -left-8 w-40 md:w-56 -rotate-2 hidden sm:block"
                  />
                </div>
              </div>

              <div className="h-10 checker-divider opacity-70" />
            </div>
          </div>
        </div>
      </section>

      {/* MERCH */}
      <section
        id="merch"
        className="scroll-mt-nav section-padding text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(43,30,26,.92), rgba(43,30,26,.92)), url(${ASSETS.merchBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-max text-center">
          <p className="kicker mb-4">Merch + Subscriptions</p>
          <h2 className="text-4xl md:text-5xl mb-6">Take The Perk Home.</h2>
          <p className="opacity-80 mb-10 max-w-2xl mx-auto">
            House blends, minimalist merch, and subscription drops - built like a
            lifestyle brand, not a souvenir shop.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left mb-10">
            {[
              { t: "House Blend Subscription", d: "Monthly roast drops + tasting notes." },
              { t: "Minimalist Mug", d: "Cream ceramic, espresso print." },
              { t: "Crewneck Sweater", d: "Soft, warm, logo-light." },
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur"
              >
                <p className="font-semibold">{x.t}</p>
                <p className="text-sm opacity-80 mt-2">{x.d}</p>
              </div>
            ))}
          </div>

          <a className="btn-primary inline-flex" href="#">
            Shop Online
          </a>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="scroll-mt-nav section-padding px-6">
        <div className="container-max">
          <div className="paper-card rounded-[28px] overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <p className="text-xs tracking-[0.22em] uppercase opacity-60 mb-4">
                  Visit
                </p>
                <h2 className="text-4xl md:text-5xl mb-5">Find Us in the City.</h2>

                <p className="opacity-80 mb-6">
                  245 Mercer St, New York, NY <br />
                  <span className="opacity-70 text-sm">(fictional flagship address)</span>
                </p>

                <div className="rounded-2xl border border-black/10 bg-white p-6">
                  <p className="font-semibold mb-2">Hours</p>
                  <p className="opacity-75 leading-relaxed">
                    Mon-Fri 7-8
                    <br />
                    Sat-Sun 8-9
                  </p>
                </div>

                <div className="mt-8 flex gap-3 flex-wrap">
                  <a className="btn-primary" href="#menu">
                    Order Your Usual
                  </a>
                  <a
                    className="px-6 py-3 rounded-full border border-black/15 hover:bg-black/5 transition font-semibold"
                    href="#"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* faux “map” panel */}
              <div
                className="min-h-90 lg:min-h-full"
                style={{
                  backgroundImage: `linear-gradient(rgba(244,239,234,.75), rgba(244,239,234,.75)), url(${ASSETS.locationBg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="h-full w-full p-8 md:p-12 flex items-end">
                  <div className="rounded-3xl bg-white/80 backdrop-blur border border-black/10 p-6 max-w-sm">
                    <p className="font-semibold">Perk &amp; Co. - Mercer</p>
                    <p className="text-sm opacity-70 mt-1">
                      A short walk from everything.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-10 stripe-divider opacity-80" />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-padding bg-[#2B1E1A] text-white text-center">
        <div className="container-max">
          <h2 className="text-5xl md:text-6xl mb-6">Stay Awhile.</h2>
          <p className="opacity-80 mb-10">Your table’s waiting.</p>
          <a className="btn-primary inline-flex px-10 py-4 text-lg" href="#location">
            Visit Today
          </a>
        </div>
      </section>
    </main>
  );
}