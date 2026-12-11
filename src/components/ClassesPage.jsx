import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaEye,
  FaLaptop,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTimes,
  FaUserCheck,
} from "react-icons/fa";
import { CLASS_CATEGORIES, classesList } from "../data/classesData";
import ClassRegistrationForm from "./ClassRegistrationForm";

function PosterCard({ item, onViewDetails, onRegister }) {
  return (
    <article className="group flex flex-col rounded-3xl bg-[#faf5ee] text-[#1f1812] border border-[#e6d5bf] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.14)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1">
      {/* Untouched Original Poster Frame */}
      <button
        type="button"
        onClick={() => onViewDetails(item)}
        aria-label={`View full poster for ${item.title}`}
        className="relative bg-[#f2e8da] p-3 flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98242]"
      >
        <img
          src={item.poster}
          alt={item.alt}
          className="w-full h-[380px] sm:h-[420px] object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </button>

      {/* Poster Summary & Actions */}
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 text-left">
        <div>
          <span className="inline-block rounded-full bg-[#f0a64d]/25 text-[#9a4612] text-[11px] font-bold uppercase tracking-wider px-3 py-1">
            {item.classType} Class
          </span>

          <h3 className="mt-3 text-lg font-bold text-[#1f1812] leading-snug">
            {item.title}
          </h3>
          <p className="mt-1 text-xs text-[#6a5646]">{item.tamilTitle}</p>

          <dl className="mt-4 space-y-2 text-xs sm:text-[13px] text-[#47382c]">
            {item.schedule && (
              <div className="flex items-start gap-2">
                <FaCalendarAlt className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.schedule}</span>
              </div>
            )}
            {item.time && (
              <div className="flex items-start gap-2">
                <FaClock className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.time}</span>
              </div>
            )}
            {item.location && (
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.location}</span>
              </div>
            )}
            {item.deadline && (
              <div className="flex items-start gap-2">
                <FaUserCheck className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.deadline}</span>
              </div>
            )}
            {item.capacity && (
              <div className="flex items-start gap-2">
                <FaUserCheck className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.capacity}</span>
              </div>
            )}
            {item.contact && (
              <div className="flex items-start gap-2">
                <FaPhoneAlt className="text-[#d98242] shrink-0 mt-0.5" />
                <span>{item.contact}</span>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#d98242]/50 bg-white hover:bg-[#f2e8da] text-[#8d4214] font-semibold text-xs sm:text-sm py-2.5 px-4 transition cursor-pointer"
          >
            <FaEye className="text-xs" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <button
            type="button"
            onClick={() => onRegister(item)}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-[#d98242] hover:bg-[#c56c2e] text-white font-semibold text-xs sm:text-sm py-2.5 px-4 shadow-sm transition cursor-pointer"
          >
            Register Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ClassesPage() {
  const [selectedClassId, setSelectedClassId] = useState(classesList[0].id);
  const [selectedClassType, setSelectedClassType] = useState(
    classesList[0].classType
  );
  const [detailModalItem, setDetailModalItem] = useState(null);

  const upcomingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_ONLINE
  );
  const ongoingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.ONGOING_ONLINE
  );
  const upcomingDirect = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_DIRECT
  );

  useEffect(() => {
    if (!detailModalItem) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setDetailModalItem(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [detailModalItem]);

  const handleRegisterClick = (item) => {
    setSelectedClassId(item.id);
    setSelectedClassType(item.classType);
    setDetailModalItem(null);
    requestAnimationFrame(() => {
      const formEl = document.getElementById("class-registration");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  return (
    <main className="pb-10">
      {/* Page Intro Hero */}
      <section className="pt-12 pb-10 sm:pt-16 sm:pb-12 px-5 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-white/15 border border-white/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Spiritual Learning &amp; Dhaya Yoga
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Classes &amp; Programs
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/95 leading-relaxed">
            Explore upcoming online sessions, ongoing daily spiritual and
            meditation classes, and direct residential programs guided by
            Dhayavu Prabhavathi Amma.
          </p>
        </div>
      </section>

      {/* CATEGORY 1: UPCOMING ONLINE CLASSES (Posters 1, 2, 3) */}
      <section
        id="upcoming-online-classes"
        aria-labelledby="heading-upcoming-online"
        className="py-10 px-5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
              Category 01 &bull; Online
            </p>
            <h2
              id="heading-upcoming-online"
              className="mt-1.5 text-2xl sm:text-3xl font-bold text-white"
            >
              Upcoming Online Classes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {upcomingOnline.map((item) => (
              <PosterCard
                key={item.id}
                item={item}
                onViewDetails={setDetailModalItem}
                onRegister={handleRegisterClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY 2: ONGOING ONLINE CLASSES (Poster 4) */}
      <section
        id="ongoing-online-classes"
        aria-labelledby="heading-ongoing-online"
        className="py-12 px-5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
              Category 02 &bull; Currently Active
            </p>
            <h2
              id="heading-ongoing-online"
              className="mt-1.5 text-2xl sm:text-3xl font-bold text-white"
            >
              Ongoing Online Classes
            </h2>
          </div>

          {ongoingOnline.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-[#faf5ee] text-[#1f1812] border-2 border-[#f0a64d] p-5 sm:p-8 shadow-[0_16px_45px_rgba(0,0,0,0.2)] grid lg:grid-cols-[1.25fr_1fr] gap-7 items-center"
            >
              <button
                type="button"
                onClick={() => setDetailModalItem(item)}
                aria-label={`View full poster for ${item.title}`}
                className="rounded-2xl bg-[#f2e8da] p-3 flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98242]"
              >
                <img
                  src={item.poster}
                  alt={item.alt}
                  className="w-full h-auto max-h-[460px] object-contain rounded-xl"
                />
              </button>

              <div className="text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 border border-emerald-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"
                  />
                  Ongoing
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#1f1812]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#6a5646]">
                  {item.tamilTitle}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#3b2d22]">
                  <FaLaptop className="text-[#d98242] shrink-0" />
                  <span>{item.platform}</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#47382c] leading-relaxed">
                  {item.highlights?.map((line) => (
                    <li
                      key={line}
                      className="rounded-xl bg-white border border-[#e6d5bf] p-3"
                    >
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailModalItem(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d98242]/50 bg-white hover:bg-[#f2e8da] text-[#8d4214] font-semibold text-sm py-2.5 px-5 transition cursor-pointer"
                  >
                    <FaEye className="text-xs" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRegisterClick(item)}
                    className="inline-flex items-center justify-center rounded-full bg-[#d98242] hover:bg-[#c56c2e] text-white font-semibold text-sm py-2.5 px-6 shadow-sm transition cursor-pointer"
                  >
                    Enquire / Register Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORY 3: UPCOMING DIRECT CLASSES (Posters 5, 6, 7) */}
      <section
        id="upcoming-direct-classes"
        aria-labelledby="heading-upcoming-direct"
        className="py-10 px-5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
              Category 03 &bull; In-Person
            </p>
            <h2
              id="heading-upcoming-direct"
              className="mt-1.5 text-2xl sm:text-3xl font-bold text-white"
            >
              Upcoming Direct Classes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {upcomingDirect.map((item) => (
              <PosterCard
                key={item.id}
                item={item}
                onViewDetails={setDetailModalItem}
                onRegister={handleRegisterClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <ClassRegistrationForm
        selectedClassId={selectedClassId}
        selectedClassType={selectedClassType}
        onSelectClass={(nextId, nextType) => {
          setSelectedClassId(nextId);
          setSelectedClassType(nextType);
        }}
        onSelectClassType={setSelectedClassType}
      />

      {/* Full Poster Details Modal */}
      {detailModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={detailModalItem.title}
          onClick={() => setDetailModalItem(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#faf5ee] text-[#1f1812] p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block rounded-full bg-[#f0a64d]/25 text-[#9a4612] text-xs font-bold uppercase tracking-wider px-3 py-1">
                  {detailModalItem.category}
                </span>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#1f1812]">
                  {detailModalItem.title}
                </h3>
                <p className="text-sm text-[#6a5646]">
                  {detailModalItem.tamilTitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDetailModalItem(null)}
                aria-label="Close class details"
                className="w-10 h-10 rounded-full bg-white border border-[#e2d2bc] hover:bg-[#d98242] hover:text-white flex items-center justify-center transition shrink-0 cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 items-start">
              <div className="rounded-2xl bg-[#f2e8da] p-3 flex justify-center">
                <img
                  src={detailModalItem.poster}
                  alt={detailModalItem.alt}
                  className="max-h-[65vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="space-y-3 text-sm text-[#3f3126] text-left">
                {detailModalItem.schedule && (
                  <p>
                    <strong>Schedule:</strong> {detailModalItem.schedule}
                  </p>
                )}
                {detailModalItem.time && (
                  <p>
                    <strong>Time:</strong> {detailModalItem.time}
                  </p>
                )}
                {detailModalItem.location && (
                  <p>
                    <strong>Venue:</strong> {detailModalItem.location}
                  </p>
                )}
                {detailModalItem.deadline && (
                  <p>
                    <strong>Registration Deadline:</strong>{" "}
                    {detailModalItem.deadline}
                  </p>
                )}
                {detailModalItem.capacity && (
                  <p>
                    <strong>Capacity:</strong> {detailModalItem.capacity}
                  </p>
                )}
                {detailModalItem.registrationNote && (
                  <p>
                    <strong>Note:</strong> {detailModalItem.registrationNote}
                  </p>
                )}
                {detailModalItem.certificate && (
                  <p>
                    <strong>Certificate:</strong> {detailModalItem.certificate}
                  </p>
                )}
                {detailModalItem.platform && (
                  <p>
                    <strong>Platform:</strong> {detailModalItem.platform}
                  </p>
                )}
                {detailModalItem.contact && (
                  <p>
                    <strong>Contact:</strong> {detailModalItem.contact}
                  </p>
                )}
                {detailModalItem.highlights && (
                  <ul className="list-disc pl-5 space-y-1.5 pt-2">
                    {detailModalItem.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => handleRegisterClick(detailModalItem)}
                    className="w-full rounded-full bg-[#d98242] hover:bg-[#c56c2e] text-white font-semibold py-3 px-6 shadow-md transition cursor-pointer"
                  >
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
