import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { areas, locales, ritualDetails } from "../content";
import { categories } from "../catalogue";
import { useLanguage } from "../language";
import { bookingCopy as b } from "../bookingCopy";
import { bookingApi } from "../bookingApi";

const times = ["morning", "afternoon", "evening", "flexible"];
const invalidFields = ["সব প্রয়োজনীয় তথ্য ও সঠিক মোবাইল নম্বর দিন।", "सभी ज़रूरी जानकारी और सही मोबाइल नंबर भरें।", "Fill in all required fields with a valid mobile number."];
const indiaDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "short", timeZone: "Asia/Kolkata" });
const stepFields = [["ritual", "customRitual"], ["date", "time", "area", "locality"], ["name", "phone"], []];
const stepLabels = [
  ["পুজো", "पूजा", "Puja"],
  ["তারিখ ও এলাকা", "तारीख और इलाका", "Date & area"],
  ["যোগাযোগ", "संपर्क", "Contact"],
  ["দেখে জমা দিন", "जाँचकर भेजें", "Review & send"],
];
const accountGate = ["পুজোর অনুরোধ করতে আগে আপনার অ্যাকাউন্টে সাইন ইন করুন বা নতুন অ্যাকাউন্ট খুলুন।", "पूजा का अनुरोध करने से पहले साइन इन करें या नया खाता बनाएँ।", "Please sign in or create an account before requesting a puja." ];
const accountLink = ["সাইন ইন / অ্যাকাউন্ট খুলুন", "साइन इन / खाता बनाएँ", "Sign in / Create account"];
const signedInAs = ["এই অ্যাকাউন্ট দিয়ে বুকিং হবে", "यह बुकिंग इस खाते से जुड़ी होगी", "This request will be linked to"];
const Motion = motion;

export default function Book() {
  const [params] = useSearchParams();
  const requested = params.get("ritual");
  return <BookingForm key={params.toString()} initialRitual={Object.hasOwn(ritualDetails, requested) ? requested : ""} preferred={params.get("purohit")?.trim().slice(0, 120)} />;
}

function BookingForm({ initialRitual, preferred }) {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const retry = useRef(null);
  const [ritual, setRitual] = useState(initialRitual);
  const [fields, setFields] = useState({});
  const [customer, setCustomer] = useState(undefined);
  const [accountError, setAccountError] = useState(false);
  const [errors, setErrors] = useState([]);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const panelRef = useRef(null);
  const bind = (name) => ({ value: fields[name] ?? "", onChange: (event) => setFields((current) => ({ ...current, [name]: event.target.value })) });

  useEffect(() => {
    let active = true;
    bookingApi("account").then((profile) => {
      if (!active) return;
      setCustomer(profile);
      setFields((current) => ({ ...current, name: current.name ?? profile.name, phone: current.phone ?? profile.phone ?? "" }));
    }).catch((cause) => {
      if (!active) return;
      setCustomer(null);
      if (cause.status !== 401) setAccountError(true);
    });
    return () => { active = false; };
  }, []);

  function validateStep(form, target = step) {
    const invalid = stepFields[target].filter((field) => {
      const control = form.elements[field];
      const value = field === "ritual" ? ritual : fields[field] ?? "";
      return (field !== "customRitual" || ritual === "other") && (!value.trim() || (control && !control.validity.valid));
    });
    setErrors(invalid);
    if (invalid.length) form.elements[invalid[0]].focus();
    return invalid.length === 0;
  }

  function advance(event) {
    if (validateStep(event.currentTarget.form)) setStep((current) => Math.min(3, current + 1));
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const details = { ritual, ...fields };
    const invalid = stepFields.flat().filter((field) => {
      const control = form.elements[field];
      const value = field === "ritual" ? ritual : details[field] ?? "";
      return (field !== "customRitual" || ritual === "other") && (!value.trim() || (control && !control.validity.valid));
    });
    setFailed(false);
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    const payload = { ...details, lang: language, preferred };
    const signature = JSON.stringify(payload);
    if (signature !== retry.current?.signature) {
      const key = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
      retry.current = { signature, key };
    }

    setBusy(true);
    try {
      const { id } = await bookingApi("bookings", { method: "POST", body: { ...payload, key: retry.current.key } });
      navigate(`/track/${id}`, { replace: true });
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const invalid = (field) => errors.includes(field) || undefined;
  if (customer === undefined) {
    return <section className="narrow page-section"><p role="status">{t(b.loading)}</p></section>;
  }
  if (!customer) {
    const next = `${location.pathname}${location.search}`;
    const signIn = `/account?next=${encodeURIComponent(next)}`;
    return (
      <section className="narrow page-section">
        <p className="coverage">{t("coverage")}</p>
        <h1>{t("book")}</h1>
        <div className="panel account-required">
          <p className="intro">{t(accountGate)}</p>
          {accountError && <p className="error" role="alert">{t(b.failure)}</p>}
          <Link className="button primary" to={signIn}>{t(accountLink)}</Link>
        </div>
      </section>
    );
  }
  return (
    <section className="narrow page-section">
      <p className="coverage">{t("coverage")}</p>
      <h1>{t("book")}</h1>
      <p className="intro">{t(b.request)}</p>
      <form className="panel booking-form" noValidate onSubmit={submit}>
        <div className="booking-progress" aria-label={t(["বুকিংয়ের ধাপ", "बुकिंग के चरण", "Booking steps"])}>
          {stepLabels.map((label, index) => <div className={`booking-progress-step ${step === index ? "is-active" : ""} ${step > index ? "is-complete" : ""}`} key={label[2]} aria-current={step === index ? "step" : undefined}><span>{step > index ? "✓" : index + 1}</span>{t(label)}</div>)}
        </div>
        <fieldset disabled={busy} className="booking-fieldset">
          <AnimatePresence mode="wait" initial={false}>
          <Motion.div ref={panelRef} key={step} className="booking-step" role="group" aria-labelledby="booking-step-heading" tabIndex={-1} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .2 }} onAnimationComplete={() => panelRef.current?.focus()}>
          <h2 id="booking-step-heading" className="sr-only">{t(stepLabels[step])}</h2>
          <div className="form-grid" hidden={step !== 0}>
            <label className="wide">{t("ritual")}
              <select name="ritual" value={ritual} onChange={(event) => setRitual(event.target.value)} required aria-invalid={invalid("ritual")}>
                <option value="">{t("pick")}</option>
                {Object.entries(categories).map(([category, label]) => <optgroup key={category} label={t(label)}>{Object.entries(ritualDetails).filter(([, item]) => item.category === category).map(([id, item]) => <option key={id} value={id}>{t(item.name)}</option>)}</optgroup>)}
                <option value="other">{t(ritualDetails.other.name)}</option>
              </select>
            </label>
            {ritual === "other" && <label className="wide">{t("customRitual")}<input name="customRitual" {...bind("customRitual")} maxLength={80} required aria-invalid={invalid("customRitual")} /></label>}
          </div>
          <div className="form-grid" hidden={step !== 1}>
            <label>{t("date")}<input name="date" type="date" {...bind("date")} min={indiaDate.format(new Date())} required aria-invalid={invalid("date")} /></label>
            <label>{t("time")}<select name="time" {...bind("time")} required aria-invalid={invalid("time")}><option value="">{t("pick")}</option>{times.map((time) => <option key={time} value={time}>{t(time)}</option>)}</select></label>
            <label>{t("area")}<select name="area" {...bind("area")} required aria-invalid={invalid("area")}><option value="">{t("pick")}</option>{Object.entries(areas).map(([id, area]) => <option key={id} value={id}>{t(area)}</option>)}</select></label>
            <label>{t("locality")}<input name="locality" {...bind("locality")} maxLength={120} required aria-invalid={invalid("locality")} /></label>
          </div>
          <div className="form-grid" hidden={step !== 2}>
            <p className="wide muted">{t(signedInAs)} {customer.email}</p>
            <label>{t("name")}<input name="name" {...bind("name")} autoComplete="name" maxLength={80} required aria-invalid={invalid("name")} /></label>
            <label>{t(b.phone)}<input name="phone" {...bind("phone")} type="tel" autoComplete="tel" inputMode="tel" pattern="(?:[+]91)?[6-9][0-9]{9}" placeholder="9876543210" maxLength={13} required aria-invalid={invalid("phone")} /></label>
            <label className="wide">{t("notes")}<textarea name="notes" {...bind("notes")} rows={3} maxLength={300} /></label>
          </div>
          <div className="booking-review" hidden={step !== 3}>
            <h2>{t(["অনুরোধের বিবরণ", "अनुरोध का विवरण", "Request details"])}</h2>
            <dl>
              <div><dt>{t("ritual")}</dt><dd>{ritual === "other" ? fields.customRitual : t(ritualDetails[ritual]?.name ?? ritualDetails.other.name)}</dd></div>
              <div><dt>{t("date")}</dt><dd>{fields.date ? new Intl.DateTimeFormat(locales[language], { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(`${fields.date}T12:00:00+05:30`)) : ""}</dd></div>
              <div><dt>{t("time")}</dt><dd>{fields.time ? t(fields.time) : ""}</dd></div>
              <div><dt>{t("area")}</dt><dd>{fields.area ? `${t(areas[fields.area])}${fields.locality ? ` · ${fields.locality}` : ""}` : ""}</dd></div>
              <div><dt>{t("name")}</dt><dd>{fields.name}</dd></div>
              <div><dt>{t(b.phone)}</dt><dd>{fields.phone}</dd></div>
              {fields.notes && <div><dt>{t("notes")}</dt><dd>{fields.notes}</dd></div>}
            </dl>
            <p className="muted">{t(["অনুরোধ জমা দেওয়ার পরও সময় ও খরচে সম্মতি না দেওয়া পর্যন্ত বুকিং নিশ্চিত হবে না।", "अनुरोध भेजने के बाद भी समय और खर्च पर सहमति होने तक बुकिंग पक्की नहीं होगी।", "Sending this request does not confirm a booking. You can review the quote before confirming."])}</p>
          </div>
          {preferred && <p>{t("preferred")} · {preferred}</p>}
          {step === 2 && <p className="muted">{t(b.privacy)}</p>}
          {errors.length > 0 && <p className="error" role="alert">{t(invalidFields)}</p>}
          {failed && <p className="error" role="alert">{t(b.failure)}</p>}
          <div className="booking-step-actions">
            {step > 0 && <button className="button secondary" type="button" onClick={() => { setErrors([]); setStep((current) => current - 1); }}>{t(["পিছনে", "वापस", "Back"])}</button>}
            {step < 3 ? <button className="button primary" type="button" onClick={advance}>{t(step === 2 ? ["অনুরোধ দেখে নিন", "अनुरोध जाँचें", "Review request"] : ["এগিয়ে যান", "आगे बढ़ें", "Continue"])} →</button> : <button className="button primary" type="submit">{t(b[busy ? "loading" : "submit"])} →</button>}
          </div>
          </Motion.div>
          </AnimatePresence>
        </fieldset>
      </form>
    </section>
  );
}
