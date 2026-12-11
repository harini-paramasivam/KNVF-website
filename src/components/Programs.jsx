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
    <section id="programs" className="py-10 sm:py-12 px-5 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Featured Program Card: Feeding Hope (matches Video 2 reference) */}
        <div className="relative overflow-hidden max-w-md sm:max-w-xl mx-auto rounded-3xl bg-gradient-to-b from-[#d4502e] via-[#dc5e36] to-[#e36c40] border border-white/25 p-5 sm:p-7 shadow-[0_14px_40px_rgba(0,0,0,0.20)]">
          <div aria-hidden="true" className="knvf-shade-sweep" />

          <div className="relative z-10">
            <div className="overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(0,0,0,0.38)]">
              <img
                src="/feeding-hope-banner.png"
                alt="Contribute towards the sacred offering of food to thousands of people"
                className="w-full h-auto block object-cover"
              />
            </div>

            <div className="text-center mt-7 px-2">
              <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-white/75 font-medium">
                Annadhanam
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                Feeding Hope
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed max-w-md mx-auto">
                No one should sleep hungry. Every meal shared brings hope, dignity
                and compassion.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="/programs/feeding-hope"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenFeedingHope();
                }}
                className="w-full inline-flex items-center justify-center rounded-full py-3.5 px-6 bg-[#d6c89a] hover:bg-[#e2d5ab] text-[#1a1612] font-semibold text-sm sm:text-[15px] transition shadow-sm"
              >
                Read More &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Additional Foundation Programs preserved from existing App.jsx */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {otherPrograms.map((prog) => (
            <div
              key={prog.title}
              className="rounded-3xl bg-white/12 backdrop-blur-md border border-white/20 p-7 text-left shadow-lg"
            >
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                {prog.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed">
                {prog.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
