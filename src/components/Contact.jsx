import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto rounded-3xl bg-cream text-ink border border-[#e6d5bf] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.14)]">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center mb-8 sm:mb-10">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.45fr_1fr] gap-5 sm:gap-6 text-left">
          <div className="rounded-2xl bg-white border border-[#e6d5bf] p-5 sm:p-6 flex items-start gap-3.5 shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
            <FaPhoneAlt
              aria-hidden="true"
              className="text-brand-strong text-lg shrink-0 mt-1"
            />
            <div className="flex flex-col gap-1 text-sm sm:text-base text-ink font-medium">
              <a
                href="tel:+919940270183"
                className="min-h-[44px] inline-flex items-center text-ink hover:text-brand-strong hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong rounded"
              >
                +91 9940270183
              </a>
              <a
                href="tel:+918925397303"
                className="min-h-[44px] inline-flex items-center text-ink hover:text-brand-strong hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong rounded"
              >
                +91 8925397303
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#e6d5bf] p-5 sm:p-6 flex items-start gap-3.5 shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
            <FaEnvelope
              aria-hidden="true"
              className="text-brand-strong text-lg shrink-0 mt-1"
            />
            <a
              href="mailto:karunainerivalarfoundation@gmail.com"
              className="min-h-[44px] inline-flex items-center [overflow-wrap:anywhere] text-sm sm:text-[15px] text-ink font-medium hover:text-brand-strong hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong rounded"
            >
              karunainerivalarfoundation@gmail.com
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#e6d5bf] p-5 sm:p-6 flex items-start gap-3.5 shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
            <FaMapMarkerAlt
              aria-hidden="true"
              className="text-brand-strong text-lg shrink-0 mt-1"
            />
            <p className="text-sm sm:text-base text-ink leading-relaxed font-medium">
              No-76, Sakthivel Nagar, 4th Street, Puzhal, Chennai - 600066.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
