import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 px-5">
      <div className="max-w-4xl mx-auto rounded-3xl bg-[#f0a64d] border border-white/35 p-8 sm:p-10 text-center shadow-[0_12px_40px_rgba(0,0,0,0.14)]">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
          Contact Us
        </h2>

        <div className="space-y-4 text-sm sm:text-base text-white">
          <p className="flex items-center justify-center gap-2.5 flex-wrap">
            <FaPhoneAlt className="text-white shrink-0" />
            <span>+91 9940270183 | +91 8925397303</span>
          </p>

          <p className="flex items-center justify-center gap-2.5 flex-wrap">
            <FaEnvelope className="text-white shrink-0" />
            <a
              href="mailto:karunainerivalarfoundation@gmail.com"
              className="hover:underline"
            >
              karunainerivalarfoundation@gmail.com
            </a>
          </p>

          <p className="flex items-center justify-center gap-2.5 flex-wrap">
            <FaMapMarkerAlt className="text-white shrink-0" />
            <span>
              No-76, Sakthivel Nagar, 4th Street, Puzhal, Chennai - 600066.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
