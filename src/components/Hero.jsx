import { FaWhatsapp } from "react-icons/fa";

export default function Hero({ onNavigateRegister }) {
  return (
    <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="max-w-[700px] mx-auto text-[32px] sm:text-[46px] lg:text-[54px] font-bold text-white leading-[1.14] tracking-tight">
          Karunai Neri Valar
          <br />
          Foundation
        </h1>

        <p className="mt-3.5 max-w-[660px] mx-auto text-[13px] sm:text-base text-white font-medium tracking-wide">
          Spiritual Growth &bull; Social Welfare &bull; Compassion &bull; Humanity
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="https://wa.me/919940270183"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-w-[185px] min-h-[44px] h-11 sm:h-12 inline-flex items-center justify-center gap-2 rounded-full border border-white/80 bg-brand-light hover:bg-[#f5b462] px-6 sm:px-7 text-sm sm:text-[15px] font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            <FaWhatsapp className="text-base sm:text-lg shrink-0" aria-hidden="true" />
            <span>Join WhatsApp</span>
          </a>

          <a
            href="/classes#class-registration"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRegister();
            }}
            className="w-full sm:w-auto min-w-[185px] min-h-[44px] h-11 sm:h-12 inline-flex items-center justify-center rounded-full border border-white/80 bg-brand-light hover:bg-[#f5b462] px-6 sm:px-7 text-sm sm:text-[15px] font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            Register Now
          </a>
        </div>

        <div className="relative overflow-hidden mt-7 sm:mt-8 max-w-[580px] mx-auto rounded-2xl bg-gradient-to-b from-[#8c440f] to-[#6d330a] border border-white/25 px-6 sm:px-8 py-5 sm:py-6 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <div aria-hidden="true" className="knvf-shade-sweep" />
          <div className="relative z-10">
            <p lang="ta" className="text-[14px] sm:text-lg font-medium text-white leading-relaxed">
              &ldquo;அறவினை யாதெனின் கொல்லாமை
              <br />
              மற்றதன் பிறவினை எல்லாம் புணர்&rdquo;
            </p>
            <p lang="ta" className="mt-3 text-xs sm:text-sm text-white font-normal">
              &mdash; திருக்குறள்
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
