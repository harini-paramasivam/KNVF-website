export default function About() {
  return (
    <section id="about" className="pt-2 pb-12 sm:pt-4 sm:pb-14 px-5 sm:px-6">
      <div
        id="amma"
        className="max-w-[1200px] mx-auto rounded-3xl bg-white text-black border border-black/10 p-6 sm:p-9 lg:p-11 shadow-[0_12px_40px_rgba(0,0,0,0.12)]"
      >
        <div className="grid md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start">
          <div className="flex justify-center md:justify-start">
            <img
              src="/Amma.jpeg"
              alt="Dhayavu Prabhavathi Amma"
              className="w-52 sm:w-60 aspect-square object-cover rounded-full border-4 border-black/10 shadow-[0_0_35px_rgba(0,0,0,0.12)]"
            />
          </div>

          <div className="text-left">
            <p className="text-xs tracking-[0.25em] uppercase text-black/75 mb-2">
              Founder &amp; Spiritual Guide
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-5">
              About Dhayavu Prabhavathi Amma
            </h2>

            <div className="space-y-4 text-sm sm:text-[15px] text-black leading-relaxed">
              <p>
                Dhayavu Prabhavathi Amma is a renowned spiritual guru, speaker,
                and Founder-President of the Karunai Neri Valar Foundation
                (KNVF), Chennai, Tamil Nadu.
              </p>

              <p>
                KNVF runs and manages two ashrams&mdash;one in Chennai and
                another in Dindigul, located at the foothills of Kodaikanal.
              </p>

              <p>
                Amma&apos;s discourses help relieve stress, negativity, and
                distractions while improving focus, clarity, and overall
                well-being, paving the way for personal growth and
                transformation. Through Self-Enquiry (Atma Vichar), Amma&apos;s
                teachings provide answers to life&apos;s questions, enabling
                individuals to discover inner peace and contentment.
              </p>

              <p>
                Amma&apos;s profound knowledge of the teachings of great saints
                and spiritual masters such as Arutprakasa Vallalar, Vethathiri
                Maharishi, Sri Ramana Maharshi, Sri Ramakrishna Paramahamsa,
                Swami Vivekananda, and many others, combined with her own
                blissful and divine experiences, inspires people to evolve into
                the best version of themselves with a higher spiritual
                perspective.
              </p>

              <p>
                Her simple and insightful explanations of Thiru Arutpa,
                Thirukkural, Thirumandiram, the Upanishads, Siddhar teachings,
                devotional poems, and Zen stories&mdash;illustrated with
                practical examples from daily life&mdash;help seekers understand
                the true purpose of human birth and spiritual evolution.
              </p>

              <p>
                Compassion, kindness, and selfless concern for all living
                beings, without expectation of reward, form the foundation of a
                meaningful human life and are the core principles of Amma&apos;s
                teachings.
              </p>

              <p>
                Under Amma&apos;s guidance, the Karunai Neri Valar Foundation
                conducts meditation programs, spiritual discourses,
                self-development workshops, and humanitarian initiatives aimed
                at transforming lives and creating a harmonious society.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
