import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Lock, Mail, Phone, Sparkles, User, UsersRound, X } from "lucide-react";

// =====================================================================
// GOOGLE SHEETS WEBHOOK URL
// Paste your deployed Google Apps Script Web App URL inside the quotes:
// =====================================================================
const GOOGLE_SCRIPT_URL = "";

// Paste the invite link for each WhatsApp / Telegram / community group below.
const GROUPS = [
  { id: "one-to-one", label: "1-on-1", description: "Personal guidance", url: "" },
  { id: "mtw-day-2", label: "MTW Day 2", description: "Day 2 group", url: "" },
  { id: "fss-3-day", label: "FSS 3-Day", description: "3-day challenge group", url: "" },
];

const RegistrationContext = createContext(null);

export function useRegistrationModal() {
  return useContext(RegistrationContext);
}

const initialForm = { name: "", phone: "", email: "", groupId: "" };

export function RegistrationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [successGroup, setSuccessGroup] = useState(null);

  const openModal = useCallback(() => {
    setStatus("idle");
    setErrorMsg("");
    setSuccessGroup(null);
    setForm(initialForm);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.email.trim();
    const selectedGroup = GROUPS.find((group) => group.id === form.groupId);

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !selectedGroup) {
      setErrorMsg("Please choose a group and fill in your name, phone number, and email address.");
      return;
    }

    setStatus("submitting");

    try {
      const payload = {
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        groupId: selectedGroup.id,
        groupName: selectedGroup.label,
        groupUrl: selectedGroup.url,
        pageUrl: window.location.href,
        submittedAt: new Date().toISOString(),
      };

      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      } else {
        console.warn(
          "[RegistrationModal] GOOGLE_SCRIPT_URL is empty. Add your Google Apps Script Web App URL in src/components/ui/RegistrationModal.jsx to save submissions to Google Sheets.",
          payload
        );
      }

      setSuccessGroup(selectedGroup);
      setStatus("success");
      setForm(initialForm);

      // Redirect only after a real group link has been added in GROUPS above.
      if (selectedGroup.url) {
        window.setTimeout(() => window.location.assign(selectedGroup.url), 900);
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong while submitting. Please try again.");
    }
  };

  return (
    <RegistrationContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/65 p-2 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative my-auto max-h-[calc(100dvh-1rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-violet-200 sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close registration form"
              className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:bg-violet-50 hover:text-violet-700 sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "success" ? (
              <div className="py-2 text-center sm:py-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2
                  id="register-modal-title"
                  className="mt-4 font-heading text-2xl font-bold text-violet-950"
                >
                  You’re Registered!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Thank you for joining the{" "}
                  <span className="font-semibold text-violet-700">
                    3-Day Hyper Scalable Doctor™ Challenge
                  </span>
                  . We’ve received your details and will share the next steps shortly.
                </p>
                <button
                  type="button"
                  onClick={() => (successGroup?.url ? window.location.assign(successGroup.url) : closeModal())}
                  className="cta-btn cta-primary mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-heading text-base font-semibold text-white transition hover:-translate-y-0.5"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {successGroup?.url ? (
                      <>
                        Open {successGroup.label} Group <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      "Done"
                    )}
                  </span>
                </button>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-violet-700 sm:px-3 sm:text-xs">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    3-Day Hyper Scalable Doctor™ Challenge
                  </span>
                  <h2
                    id="register-modal-title"
                    className="mt-2 pr-6 font-heading text-xl font-bold leading-tight text-violet-950 sm:mt-3 sm:pr-0 sm:text-2xl sm:leading-snug"
                  >
                    Reserve Your Spot Now
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-5 text-slate-600 sm:text-sm">
                    Enter your details below to register &amp; unlock your ₹10,000/- bonus bundle free.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
                  <fieldset>
                    <legend className="text-[10px] font-bold uppercase tracking-wider text-slate-700 sm:text-xs">
                      Choose Your Group
                    </legend>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {GROUPS.map((group) => {
                        const selected = form.groupId === group.id;
                        return (
                          <button
                            key={group.id}
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, groupId: group.id }));
                              setErrorMsg("");
                            }}
                            aria-pressed={selected}
                            className={`min-h-[70px] rounded-xl border p-2.5 text-left transition focus:outline-none focus:ring-2 focus:ring-violet-300 sm:min-h-0 sm:p-3 ${
                              selected
                                ? "border-violet-600 bg-violet-600 text-white shadow-md"
                                : "border-violet-200 bg-violet-50 text-violet-900 hover:border-violet-400 hover:bg-violet-100"
                            }`}
                          >
                            <span className="flex items-center gap-1 text-xs font-extrabold sm:gap-1.5 sm:text-sm">
                              <UsersRound className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                              {group.label}
                            </span>
                            <span className={`mt-1 block text-[10px] leading-tight sm:text-xs ${selected ? "text-violet-100" : "text-slate-600"}`}>
                              {group.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 sm:text-xs"
                    >
                      Full Name
                    </label>
                    <div className="relative mt-1">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Dr. Aarav Sharma"
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 sm:h-auto sm:py-3"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 sm:text-xs"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <div className="relative mt-1">
                      <Phone
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        inputMode="tel"
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 sm:h-auto sm:py-3"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 sm:text-xs"
                    >
                      Email Address
                    </label>
                    <div className="relative mt-1">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-500"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="doctor@clinic.com"
                        inputMode="email"
                        className="h-11 w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200 sm:h-auto sm:py-3"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 ring-1 ring-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="cta-btn cta-primary mt-1 inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-5 py-3 font-heading text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 sm:mt-2 sm:min-h-[52px] sm:px-6 sm:py-3.5 sm:text-base"
                  >
                    <span className="cta-shine" aria-hidden="true" />
                    <span className="relative z-10">
                      {status === "submitting" ? "Submitting..." : "Complete My Registration →"}
                    </span>
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-0.5 text-[10px] text-slate-500 sm:pt-1 sm:text-xs">
                    <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    100% secure. Your details are never shared.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </RegistrationContext.Provider>
  );
}
