import { useState } from "react";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaPaperPlane,
  FaSpinner,
} from "react-icons/fa";
import { CLASS_CATEGORIES, classesList } from "../data/classesData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateMobile(value) {
  const digits = value.replace(/[\s\-().+]/g, "");
  return /^\d{10,15}$/.test(digits);
}

export default function ClassRegistrationForm({
  selectedClassId,
  selectedClassType,
  onSelectClass,
  onSelectClassType,
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [cityLocation, setCityLocation] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: 'success' | 'error', text: string }

  const selectedClass =
    classesList.find((c) => c.id === selectedClassId) || classesList[0];
  const classId = selectedClass.id;
  const classType = selectedClassType || selectedClass.classType;

  const handleClassChange = (nextId) => {
    const found = classesList.find((c) => c.id === nextId);
    if (found) {
      onSelectClass(found.id, found.classType);
      setErrors((prev) => ({
        ...prev,
        classId: undefined,
        classType: undefined,
        cityLocation:
          found.classType !== "Direct" ? undefined : prev.cityLocation,
      }));
      setSubmitState(null);
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!mobile.trim()) {
      nextErrors.mobile = "Mobile number is required.";
    } else if (!validateMobile(mobile.trim())) {
      nextErrors.mobile = "Enter a valid mobile number (10 to 15 digits).";
    }
    if (!classId) {
      nextErrors.classId = "Please select a class.";
    }
    if (classType !== "Online" && classType !== "Direct") {
      nextErrors.classType = "Please choose Online or Direct.";
    }
    if (classType === "Direct" && !cityLocation.trim()) {
      nextErrors.cityLocation =
        "City / Location is required for Direct classes.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState(null);
      return;
    }

    setErrors({});
    setSubmitState(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          classId: selectedClass.id,
          className: selectedClass.title,
          classCategory: selectedClass.category,
          classType,
          cityLocation: cityLocation.trim(),
          message: message.trim(),
        }),
      });

      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok || payload.success !== true) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitState({
          type: "error",
          text:
            payload.error ||
            "Registration could not be sent right now. Please check your connection or contact the foundation directly.",
        });
        return;
      }

      setSubmitState({
        type: "success",
        text:
          payload.message ||
          "Your class registration has been submitted and sent to Karunai Neri Valar Foundation.",
      });
      setFullName("");
      setEmail("");
      setMobile("");
      setCityLocation("");
      setMessage("");
    } catch {
      setSubmitState({
        type: "error",
        text: "Unable to reach the registration server. Please try again later or reach us via the phone numbers on the poster.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const upcomingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_ONLINE
  );
  const ongoingOnline = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.ONGOING_ONLINE
  );
  const upcomingDirect = classesList.filter(
    (c) => c.category === CLASS_CATEGORIES.UPCOMING_DIRECT
  );

  return (
    <section
      id="class-registration"
      aria-labelledby="registration-heading"
      className="py-14 sm:py-20 px-5"
    >
      <div className="max-w-3xl mx-auto rounded-3xl bg-[#faf5ee] text-[#1f1812] border border-[#e6d5bf] p-6 sm:p-10 shadow-[0_18px_48px_rgba(0,0,0,0.18)]">
        <div className="text-left mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#c96227]">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] bg-[#d98242] rounded-full"
            />
            Class Registration
          </span>
          <h2
            id="registration-heading"
            className="mt-2 text-2xl sm:text-3xl font-bold text-[#1f1812]"
          >
            Register for a Class
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5c4b3e]">
            Complete the form below to register. Submissions are sent directly
            to Karunai Neri Valar Foundation.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
          {/* Full Name & Email */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="reg-full-name"
                className="block text-sm font-semibold text-[#2d2219] mb-1.5"
              >
                Full Name <span className="text-[#c94127]">*</span>
              </label>
              <input
                id="reg-full-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName)
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "err-fullName" : undefined}
                className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] placeholder:text-[#9c8977] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
              />
              {errors.fullName && (
                <p id="err-fullName" className="mt-1 text-xs text-[#b8321c]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-[#2d2219] mb-1.5"
              >
                Email Address <span className="text-[#c94127]">*</span>
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
                className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] placeholder:text-[#9c8977] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
              />
              {errors.email && (
                <p id="err-email" className="mt-1 text-xs text-[#b8321c]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Mobile Number & Class Type */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="reg-mobile"
                className="block text-sm font-semibold text-[#2d2219] mb-1.5"
              >
                Mobile Number <span className="text-[#c94127]">*</span>
              </label>
              <input
                id="reg-mobile"
                type="tel"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (errors.mobile)
                    setErrors((prev) => ({ ...prev, mobile: undefined }));
                }}
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? "err-mobile" : undefined}
                className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] placeholder:text-[#9c8977] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
              />
              {errors.mobile && (
                <p id="err-mobile" className="mt-1 text-xs text-[#b8321c]">
                  {errors.mobile}
                </p>
              )}
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#2d2219] mb-1.5">
                Class Type <span className="text-[#c94127]">*</span>
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {["Online", "Direct"].map((mode) => {
                  const active = classType === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        onSelectClassType(mode);
                        setErrors((prev) => ({
                          ...prev,
                          classType: undefined,
                          cityLocation:
                            mode !== "Direct" ? undefined : prev.cityLocation,
                        }));
                      }}
                      aria-pressed={active}
                      className={`rounded-xl py-2.5 px-4 text-sm font-semibold border transition cursor-pointer ${
                        active
                          ? "bg-[#d98242] text-white border-[#d98242] shadow-xs"
                          : "bg-white text-[#4a3b2f] border-[#dccab3] hover:border-[#d98242]"
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
              {errors.classType && (
                <p className="mt-1 text-xs text-[#b8321c]">{errors.classType}</p>
              )}
            </div>
          </div>

          {/* Select Class */}
          <div>
            <label
              htmlFor="reg-class"
              className="block text-sm font-semibold text-[#2d2219] mb-1.5"
            >
              Select Class <span className="text-[#c94127]">*</span>
            </label>
            <select
              id="reg-class"
              value={classId}
              onChange={(e) => handleClassChange(e.target.value)}
              aria-invalid={Boolean(errors.classId)}
              className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
            >
              <optgroup label={CLASS_CATEGORIES.UPCOMING_ONLINE}>
                {upcomingOnline.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label={CLASS_CATEGORIES.ONGOING_ONLINE}>
                {ongoingOnline.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label={CLASS_CATEGORIES.UPCOMING_DIRECT}>
                {upcomingDirect.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </optgroup>
            </select>
            {errors.classId && (
              <p className="mt-1 text-xs text-[#b8321c]">{errors.classId}</p>
            )}
          </div>

          {/* City / Location (Required for Direct classes) */}
          <div>
            <label
              htmlFor="reg-city"
              className="block text-sm font-semibold text-[#2d2219] mb-1.5"
            >
              City / Location{" "}
              {classType === "Direct" ? (
                <span className="text-[#c94127]">* (Required for Direct class)</span>
              ) : (
                <span className="text-[#7c6958] font-normal">(Optional)</span>
              )}
            </label>
            <input
              id="reg-city"
              type="text"
              value={cityLocation}
              onChange={(e) => {
                setCityLocation(e.target.value);
                if (errors.cityLocation)
                  setErrors((prev) => ({ ...prev, cityLocation: undefined }));
              }}
              placeholder={
                selectedClass.location
                  ? `Your city (Venue: ${selectedClass.location})`
                  : "Enter your city or location"
              }
              aria-invalid={Boolean(errors.cityLocation)}
              aria-describedby={errors.cityLocation ? "err-city" : undefined}
              className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] placeholder:text-[#9c8977] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
            />
            {errors.cityLocation && (
              <p id="err-city" className="mt-1 text-xs text-[#b8321c]">
                {errors.cityLocation}
              </p>
            )}
          </div>

          {/* Message / Additional Information */}
          <div>
            <label
              htmlFor="reg-message"
              className="block text-sm font-semibold text-[#2d2219] mb-1.5"
            >
              Message / Additional Information{" "}
              <span className="text-[#7c6958] font-normal">(Optional)</span>
            </label>
            <textarea
              id="reg-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any questions, preferred batch notes, or additional information"
              className="w-full rounded-xl bg-white border border-[#dccab3] px-4 py-2.5 text-sm text-[#1f1812] placeholder:text-[#9c8977] focus:outline-none focus:ring-2 focus:ring-[#d98242] focus:border-[#d98242]"
            />
          </div>

          {/* Status Message */}
          {submitState && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-4 flex items-start gap-3 text-sm ${
                submitState.type === "success"
                  ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
                  : "bg-red-50 border border-red-200 text-red-900"
              }`}
            >
              {submitState.type === "success" ? (
                <FaCheckCircle className="text-emerald-600 text-lg shrink-0 mt-0.5" />
              ) : (
                <FaExclamationCircle className="text-red-600 text-lg shrink-0 mt-0.5" />
              )}
              <p>{submitState.text}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#d98242] hover:bg-[#c56c2e] disabled:opacity-65 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base py-3.5 px-6 shadow-md transition cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d98242]/40"
          >
            {isSubmitting ? (
              <>
                <FaSpinner className="animate-spin" aria-hidden="true" />
                <span>Submitting Registration...</span>
              </>
            ) : (
              <>
                <FaPaperPlane className="text-sm" aria-hidden="true" />
                <span>Submit Registration</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
