import { FaWhatsapp } from "react-icons/fa";

export default function Hero({ onNavigateSection }) {
  return (
    <section className="relative pt-12 pb-14 sm:pt-20 sm:pb-24 px-5">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-[32px] sm:text-5xl md:text-[54px] font-bold text-white leading-[1.16] tracking-tight">
          Karunai Neri Valar
          <br />
          Foundation
        </h1>

        <p className="mt-4 text-[12px] sm:text-base text-white/90 font-medium tracking-wide">
          Spiritual Growth &bull; Social Welfare &bull; Compassion &bull; Humanity
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="https://wa.me/919940270183"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-[#f0a64d] hover:bg-[#f5b462] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition"
          >
            <FaWhatsapp className="text-base sm:text-lg" />
            <span>Join WhatsApp</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("contact");
            }}
            className="inline-flex items-center justify-center rounded-full border border-white/80 bg-[#f0a64d] hover:bg-[#f5b462] px-6 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition"
          >
            Register Now
          </a>
        </div>

        <div className="relative overflow-hidden mt-8 sm:mt-10 max-w-xl mx-auto rounded-2xl bg-gradient-to-b from-white/15 via-black/15 to-black/30 backdrop-blur-md border border-white/25 px-6 sm:px-8 py-6 sm:py-8 shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
          <div aria-hidden="true" className="knvf-shade-sweep" />
          <div className="relative z-10">
            <p className="text-[14px] sm:text-lg font-medium text-white leading-relaxed">
              &ldquo;அறவினை யாதெனின் கொல்லாமை
              <br />
              மற்றதன் பிறவினை எல்லாம் புணர்&rdquo;
            </p>
            <p className="mt-3 text-xs sm:text-sm text-white/80 font-normal">
              &mdash; திருக்குறள்
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
