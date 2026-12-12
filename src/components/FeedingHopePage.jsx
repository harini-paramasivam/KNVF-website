export default function FeedingHopePage({ onBackToPrograms }) {
  return (
    <main className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <article className="relative overflow-hidden max-w-2xl mx-auto rounded-3xl bg-gradient-to-b from-[#b4421c] via-[#b84b1c] to-[#ba551b] border border-white/25 p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(0,0,0,0.22)]">
          <div aria-hidden="true" className="knvf-shade-sweep" />

          <div className="relative z-10">
            <div className="overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(0,0,0,0.38)]">
              <img
                src="/feeding-hope-banner.webp"
                srcSet="/feeding-hope-banner-640.webp 640w, /feeding-hope-banner.webp 1400w"
                sizes="(min-width: 768px) 608px, 92vw"
                width={1400}
                height={620}
                loading="eager"
                fetchPriority="high"
                alt="Contribute towards the sacred offering of food to thousands of people"
                className="w-full h-auto block object-cover"
              />
            </div>

            <div className="text-center mt-7 px-2">
              <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-white font-semibold">
                Annadhanam
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                Feeding Hope
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white leading-relaxed max-w-md mx-auto">
                No one should sleep hungry. Every meal shared brings hope, dignity
                and compassion.
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onBackToPrograms}
                className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full py-3 px-6 bg-[#f8e3bd] hover:bg-[#fcecd0] text-ink font-semibold text-sm sm:text-[15px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#b84b1c]"
              >
                Read Less &uarr;
              </button>
            </div>

            <div className="mt-7 flex justify-center">
              <img
                src="/vallalar.webp"
                srcSet="/vallalar-640.webp 640w, /vallalar.webp 800w"
                sizes="(min-width: 640px) 240px, 210px"
                width={800}
                height={1040}
                loading="lazy"
                decoding="async"
                alt="Vallalar (Ramalinga Adigal)"
                className="w-[210px] sm:w-[240px] h-auto rounded-2xl shadow-lg object-cover border border-white/15"
              />
            </div>

            <div className="mt-7 max-w-[68ch] mx-auto space-y-5 text-sm sm:text-[15.5px] text-white leading-[1.7] text-left">
              <p>
                Vallalar (Ramalinga Adigal) considered feeding the hungry as the
                highest form of spiritual service. He taught that hunger is the
                greatest suffering of humanity and that compassion towards all
                living beings (Jeeva Karunyam) is the true path to realizing God.
              </p>

              <p>
                To put this principle into practice, Vallalar established the Sathya
                Dharma Salai at Vadalur in 1867, where free meals have been served
                to everyone without distinction of caste, religion, or social
                status. The sacred fire lit by Vallalar is believed to have been
                continuously maintained ever since, symbolizing the eternal spirit
                of compassion and selfless service.
              </p>

              <p>
                Inspired by these timeless ideals, Karunai Neri Valar Foundation
                (KNVF) continues the sacred tradition of Annadhanam with love and
                humility. For us, feeding the hungry is not merely the act of
                serving food&mdash;it is an expression of compassion, dignity, and
                gratitude. Every meal shared offers hope, restores strength, and
                reminds another human being that they are valued and cared for.
                Through the dedicated efforts of our volunteers and supporters, we
                strive to ensure that no one is left hungry, carrying forward
                Vallalar&apos;s vision of a world rooted in kindness, equality, and
                unconditional love.
              </p>
            </div>

            <blockquote className="mt-7 rounded-2xl border border-white/25 bg-[#7d3c0d]/85 px-4 sm:px-6 py-5 sm:py-6 text-left">
              <p
                lang="ta"
                className="text-[12.5px] sm:text-[15px] text-white font-medium leading-relaxed"
              >
                &ldquo;பசித்திரு ஒருவனைப் பார்த்து இரங்காத
                <br />
                மனம், இறைவனை அறியாத மனம்.&rdquo;
              </p>
              <p className="mt-3 text-[13px] sm:text-[15px] italic text-white leading-relaxed">
                &ldquo;The heart that does not melt on seeing a hungry person cannot
                truly know God.&rdquo;
              </p>
              <footer className="mt-4 text-[10.5px] sm:text-xs tracking-[0.16em] uppercase text-white">
                &mdash; RAMALINGA SWAMIGAL (VALLALAR)
              </footer>
            </blockquote>
          </div>
        </article>
      </div>
    </main>
  );
}
