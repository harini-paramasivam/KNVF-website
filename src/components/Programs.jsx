export default function Programs({ onOpenFeedingHope }) {
  const otherPrograms = [
    {
      title: "Meditation Programs",
      description:
        "Guided meditation sessions for inner peace and spiritual growth.",
    },
    {
      title: "Spiritual Discourses",
      description:
        "Teachings based on Vallalar, Ramana Maharshi and Vivekananda.",
    },
    {
      title: "Humanitarian Services",
      description:
        "Compassion-driven initiatives for social welfare and community development.",
    },
  ];

  return (
    <section
      id="programs"
      className="py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Featured Program Card: Feeding Hope */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#b4421c] via-[#b84b1c] to-[#ba551b] border border-white/25 p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1">
          <div aria-hidden="true" className="knvf-shade-sweep" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(0,0,0,0.38)]">
              <img
                src="/feeding-hope-banner.webp"
                srcSet="/feeding-hope-banner-640.webp 640w, /feeding-hope-banner.webp 1400w"
                sizes="(min-width: 1024px) 520px, (min-width: 768px) 44vw, 92vw"
                width={1400}
                height={620}
                loading="lazy"
                decoding="async"
                alt="Contribute towards the sacred offering of food to thousands of people"
                className="w-full h-auto block object-cover"
              />
            </div>

            <div className="text-center md:text-left px-1 sm:px-2">
              <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-white font-semibold">
                Annadhanam
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Feeding Hope
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white leading-relaxed max-w-md mx-auto md:mx-0">
                No one should sleep hungry. Every meal shared brings hope, dignity
                and compassion.
              </p>

              <div className="mt-6">
                <a
                  href="/programs/feeding-hope"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenFeedingHope();
                  }}
                  className="w-full sm:w-auto min-w-[210px] min-h-[44px] inline-flex items-center justify-center rounded-full py-3 px-7 bg-[#f8e3bd] hover:bg-[#fcecd0] text-ink font-semibold text-sm sm:text-[15px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#b84b1c]"
                >
                  Read More &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Foundation Programs */}
        <div className="mt-10 sm:mt-12 grid md:grid-cols-3 gap-6">
          {otherPrograms.map((prog) => (
            <div
              key={prog.title}
              className="rounded-3xl bg-[#8c440f] border border-white/20 p-7 text-left shadow-lg transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                {prog.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-white leading-relaxed">
                {prog.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
