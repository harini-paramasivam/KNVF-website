import { useCallback, useEffect, useRef, useState } from "react";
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
import { useDialogFocus } from "../utils/useDialogFocus";

const TAMIL_SEGMENT_RE = /([\u0B80-\u0BFF][\u0B80-\u0BFF\s\p{P}]*)/gu;

function renderWithTamilLang(text) {
  if (!text || !/[\u0B80-\u0BFF]/.test(text)) return text;
  const parts = String(text).split(TAMIL_SEGMENT_RE);
  return parts.map((part, idx) =>
    /[\u0B80-\u0BFF]/.test(part) ? (
      <span key={idx} lang="ta">
        {part}
      </span>
    ) : (
      part
    )
  );
}

function PosterCard({ item, isFirstPoster = false, onViewDetails, onRegister }) {
  const details = [
    item.schedule ? { key: "schedule", Icon: FaCalendarAlt, text: item.schedule } : null,
    item.time ? { key: "time", Icon: FaClock, text: item.time } : null,
    item.location ? { key: "location", Icon: FaMapMarkerAlt, text: item.location } : null,
    item.deadline ? { key: "deadline", Icon: FaUserCheck, text: item.deadline } : null,
    item.capacity ? { key: "capacity", Icon: FaUserCheck, text: item.capacity } : null,
    item.contact ? { key: "contact", Icon: FaPhoneAlt, text: item.contact } : null,
  ].filter(Boolean);

  return (
    <article className="group flex flex-col rounded-3xl bg-cream text-ink border border-[#e6d5bf] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.14)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1">
      {/* Untouched Original Poster Frame */}
      <button
        type="button"
        onClick={(e) => onViewDetails(item, e.currentTarget)}
        aria-label={`View full poster for ${item.title}`}
        className="relative bg-[#f2e8da] p-3 flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong"
      >
        <img
          src={item.poster}
          srcSet={`${item.poster480} 480w, ${item.poster640} 640w, ${item.poster} ${item.width}w`}
          sizes="(min-width: 640px) 280px, 254px"
          width={item.width}
          height={item.height}
          loading={isFirstPoster ? "eager" : "lazy"}
          fetchPriority={isFirstPoster ? "high" : undefined}
          decoding={isFirstPoster ? "sync" : "async"}
          alt={item.alt}
          className="w-full h-[380px] sm:h-[420px] object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </button>

      {/* Poster Summary & Actions */}
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 text-left">
        <div>
          <span className="inline-block rounded-full bg-brand-light/30 text-brand-strong-hover text-[11px] font-bold uppercase tracking-wider px-3 py-1">
            {item.classType} Class
          </span>

          <h3 className="mt-3 text-lg font-bold text-ink leading-snug">
            {item.title}
          </h3>
          <p lang="ta" className="mt-1 text-xs text-[#47382c]">
            {item.tamilTitle}
          </p>

          <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-[#3f3126]">
            {details.map(({ key, Icon, text }) => (
              <li key={key} className="flex items-start gap-2">
                <Icon className="text-brand-strong shrink-0 mt-0.5" aria-hidden="true" />
                <span>{renderWithTamilLang(text)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={(e) => onViewDetails(item, e.currentTarget)}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-strong/50 bg-white hover:bg-[#f2e8da] text-brand-strong font-semibold text-xs sm:text-sm py-2.5 px-4 transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong"
          >
            <FaEye className="text-xs" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <button
            type="button"
            onClick={() => onRegister(item)}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-full bg-brand-strong hover:bg-brand-strong-hover text-white font-semibold text-xs sm:text-sm py-2.5 px-4 shadow-sm transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
  const modalTriggerRef = useRef(null);
  const skipRestoreFocusRef = useRef(false);

  const upcomingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_ONLINE
  );
  const ongoingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.ONGOING_ONLINE
  );
  const upcomingDirect = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_DIRECT
  );

  const closeModal = useCallback(() => {
    setDetailModalItem(null);
  }, []);

  const openModal = useCallback((item, triggerEl) => {
    modalTriggerRef.current = triggerEl || document.activeElement;
    setDetailModalItem(item);
  }, []);

  const modalDialogRef = useDialogFocus(
    Boolean(detailModalItem),
    closeModal,
    modalTriggerRef,
    skipRestoreFocusRef
  );

  const scrollAndFocusRegistration = useCallback((behavior = "smooth") => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const formEl = document.getElementById("class-registration");
        if (formEl) {
          formEl.scrollIntoView({ behavior, block: "start" });
        }
        const nameInput = document.getElementById("reg-full-name");
        if (nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      });
    });
  }, []);

  useEffect(() => {
    if (window.location.hash === "#class-registration") {
      scrollAndFocusRegistration("smooth");
    }
  }, [scrollAndFocusRegistration]);

  const handleRegisterClick = (item) => {
    if (detailModalItem) {
      skipRestoreFocusRef.current = true;
    }
    setSelectedClassId(item.id);
    setSelectedClassType(item.classType);
    setDetailModalItem(null);
    scrollAndFocusRegistration("smooth");
  };

  return (
    <main className="pb-10">
      {/* Page Intro Hero */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-[#8c440f] border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Spiritual Learning &amp; Dhaya Yoga
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Classes &amp; Programs
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white leading-relaxed">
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
        className="py-10 sm:py-14 px-4 sm:px-6 scroll-mt-20 md:scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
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
            {upcomingOnline.map((item, idx) => (
              <PosterCard
                key={item.id}
                item={item}
                isFirstPoster={idx === 0}
                onViewDetails={openModal}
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
        className="py-10 sm:py-14 px-4 sm:px-6 scroll-mt-20 md:scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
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
              className="rounded-3xl bg-cream text-ink border-2 border-brand-light p-5 sm:p-8 shadow-[0_16px_45px_rgba(0,0,0,0.2)] grid lg:grid-cols-[1.25fr_1fr] gap-7 items-center transition-all duration-300 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={(e) => openModal(item, e.currentTarget)}
                aria-label={`View full poster for ${item.title}`}
                className="rounded-2xl bg-[#f2e8da] p-3 flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong"
              >
                <img
                  src={item.poster}
                  srcSet={`${item.poster480} 480w, ${item.poster640} 640w, ${item.poster} ${item.width}w`}
                  sizes="(min-width: 1024px) 580px, 340px"
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  alt={item.alt}
                  className="w-full h-auto max-h-[460px] object-contain rounded-xl"
                />
              </button>

              <div className="text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 border border-emerald-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse"
                  />
                  Ongoing
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-ink">
                  {item.title}
                </h3>
                <p lang="ta" className="mt-1 text-xs sm:text-sm text-[#47382c]">
                  {item.tamilTitle}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#3b2d22]">
                  <FaLaptop className="text-brand-strong shrink-0" aria-hidden="true" />
                  <span>{item.platform}</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#3f3126] leading-relaxed">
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
                    onClick={(e) => openModal(item, e.currentTarget)}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-brand-strong/50 bg-white hover:bg-[#f2e8da] text-brand-strong font-semibold text-sm py-2.5 px-5 transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong"
                  >
                    <FaEye className="text-xs" aria-hidden="true" />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRegisterClick(item)}
                    className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-brand-strong hover:bg-brand-strong-hover text-white font-semibold text-sm py-2.5 px-6 shadow-sm transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
        className="py-10 sm:py-14 px-4 sm:px-6 scroll-mt-20 md:scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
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
                onViewDetails={openModal}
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
          ref={modalDialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={detailModalItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-cream text-ink p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block rounded-full bg-brand-light/30 text-brand-strong-hover text-xs font-bold uppercase tracking-wider px-3 py-1">
                  {detailModalItem.category}
                </span>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-ink">
                  {detailModalItem.title}
                </h3>
                <p lang="ta" className="text-sm text-[#47382c]">
                  {detailModalItem.tamilTitle}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close class details"
                className="w-11 h-11 rounded-full bg-white border border-[#cbb79e] hover:bg-brand-strong hover:text-white text-ink flex items-center justify-center transition shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 items-start">
              <div className="rounded-2xl bg-[#f2e8da] p-3 flex justify-center">
                <img
                  src={detailModalItem.poster}
                  srcSet={`${detailModalItem.poster640} 640w, ${detailModalItem.poster} ${detailModalItem.width}w`}
                  sizes="(min-width: 768px) 420px, 90vw"
                  width={detailModalItem.width}
                  height={detailModalItem.height}
                  alt={detailModalItem.alt}
                  className="max-h-[65vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="space-y-3 text-sm text-[#3f3126] text-left">
                {detailModalItem.schedule && (
                  <p>
                    <strong>Schedule:</strong>{" "}
                    {renderWithTamilLang(detailModalItem.schedule)}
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
                    <strong>Note:</strong>{" "}
                    {renderWithTamilLang(detailModalItem.registrationNote)}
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
                    className="w-full min-h-[44px] rounded-full bg-brand-strong hover:bg-brand-strong-hover text-white font-semibold py-3 px-6 shadow-md transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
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
