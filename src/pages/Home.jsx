import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "../language";
import { bookingCopy as b } from "../bookingCopy";
import { RitualGrid } from "../components/RitualCard";

const Motion = motion;

const heroHeadline = {
  bn: [["আপনার প্রতিটি ", false], ["শুভ মুহূর্তে", true], [", পাশে থাকুক একজন ", false], ["অভিজ্ঞ পুরোহিত", true], ["।", false]],
  hi: [["हर ", false], ["शुभ अवसर", true], [" पर, आपके साथ हों एक ", false], ["अनुभवी पुरोहित", true], ["।", false]],
  en: [["An ", false], ["experienced purohit", true], [" beside you for every ", false], ["auspicious moment", true], [".", false]],
};
const heroTagline = [
  "আপনার পছন্দের পুজো, আপনার পরিবারের জন্য স্থানীয় পুরোহিতের অনুরোধ জানান।",
  "अपनी पसंद की पूजा के लिए अपने परिवार हेतु स्थानीय पुरोहित का अनुरोध भेजें।",
  "Choose your puja and request a local purohit for your family.",
];
const heroIntro = ["গৃহপ্রবেশ, অন্নপ্রাশন বা বাড়ির পুজো। তারিখ আর এলাকা জানান, আমরা স্থানীয় পুরোহিতের সঙ্গে সময় মিলিয়ে দেব।", "गृह प्रवेश, अन्नप्राशन या घर की पूजा। तारीख और इलाका बताएं, हम स्थानीय पुरोहित की उपलब्धता देखेंगे।", "For griha pravesh, annaprashan and home pujas. Share your date and locality and we’ll check availability with a local purohit."];
const stepDetails = [
  ["তালিকা থেকে পুজোটি বেছে নিন, অথবা আপনার পুজোর নাম লিখুন।", "सूची से पूजा चुनें या अपनी पूजा का नाम लिखें।", "Pick a puja from the catalogue or tell us what you’re planning."],
  ["সাইন ইন করুন বা অ্যাকাউন্ট খুলুন, তারপর তারিখ ও এলাকা জানান। আপনার নাম ও নম্বর আগে থেকেই পূরণ থাকবে।", "साइन इन करें या खाता बनाएँ, फिर तारीख और इलाका बताएं। आपका नाम और मोबाइल नंबर पहले से भरा रहेगा।", "Sign in or create an account, then share your date and area. Your name and mobile number prefill."],
  ["পুরোহিতের সময় ও খরচের প্রস্তাব দেখুন; আপনার সম্মতির পর বুকিং নিশ্চিত হবে।", "पुरोहित की उपलब्धता और खर्च देखें; आपकी सहमति के बाद बुकिंग पक्की होगी।", "Review the purohit’s availability and quote; your booking is confirmed after you accept."],
];
const reassurance = [
  ["বুকিংয়ের আগে খরচ জানুন", "बुकिंग से पहले खर्च जानें", "Know the quote before you confirm"],
  ["পুরোহিতের সময় মিলিয়ে নেওয়া হয়", "पुरोहित का समय मिलाया जाता है", "Availability is checked for your date"],
  ["নিজস্ব বুকিং লিঙ্কে অগ্রগতি দেখুন", "अपने बुकिंग लिंक पर अपडेट देखें", "Follow updates through your booking link"],
];
const faqs = [
  [["অনুরোধ পাঠালেই কি বুকিং নিশ্চিত?", "अनुरोध भेजते ही बुकिंग पक्की हो जाती है?", "Is my booking confirmed when I send a request?"], ["না। আগে পুরোহিতের সময় এবং খরচ জানানো হবে। আপনি খরচে সম্মতি দিলে তবেই বুকিং নিশ্চিত হবে।", "नहीं। पहले पुरोहित का समय और खर्च बताया जाएगा। आपकी सहमति के बाद ही बुकिंग पक्की होगी।", "No. We first check availability and share the quote. The booking is confirmed only after you accept it."]],
  [["কোন কোন এলাকায় পরিষেবা পাওয়া যায়?", "किन इलाकों में सेवा उपलब्ध है?", "Where is the service available?"], ["ইংরেজবাজার এবং পুরাতন মালদায় অনুরোধ পাঠাতে পারেন। অন্য মালদা এলাকার জন্যও ফর্মে আপনার এলাকা জানান।", "इंग्लिश बाज़ार और पुराने मालदा में अनुरोध भेजें। मालदा के दूसरे इलाके के लिए भी फ़ॉर्म में जगह बताएं।", "Requests are available for English Bazar and Old Malda. You can share another Malda locality in the form and ask us to check."]],
  [["কোনও বিশেষ পুজো তালিকায় না থাকলে?", "अगर पूजा सूची में न हो तो?", "What if my puja is not listed?"], ["বুকিং ফর্মে ‘অন্যান্য পুজো’ বেছে নিয়ে পুজোর নাম লিখুন।", "बुकिंग फ़ॉर्म में ‘अन्य पूजा’ चुनकर पूजा का नाम लिखें।", "Choose “Other puja” in the booking form and enter its name."]],
];
const reveal = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: .45, ease: "easeOut" } };

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <>
      <Motion.section className="hero" initial="initial" animate="visible" variants={{ initial: {}, visible: { transition: { staggerChildren: .12, delayChildren: .08 } } }}>
        <div className="hero-copy">
          <Motion.p className="coverage" variants={{ initial: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}><span className="coverage-dot" />{t("coverage")}</Motion.p>
          <Motion.h1 variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 }}}>
            {heroHeadline[language].map(([part, highlight], index) => highlight ? <span className="hero-highlight" key={index}>{part}</span> : part)}
          </Motion.h1>
          <Motion.p className="intro" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>{t(heroIntro)}</Motion.p>
          <Motion.div className="actions" variants={{ initial: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
            <Link className="button primary" to="/book">{t("book")} <span aria-hidden="true">→</span></Link>
            <a href="#pujas" className="button secondary">{t(["পুজোগুলি দেখুন", "पूजाएँ देखें", "Explore pujas"])}</a>
          </Motion.div>
        </div>
        <div className="hero-visual">
          <svg className="hero-mandala" viewBox="0 0 480 480" fill="none" aria-hidden="true">
            <circle cx="240" cy="240" r="206" />
            <circle cx="240" cy="240" r="188" />
            <circle cx="240" cy="240" r="147" />
            <circle cx="240" cy="240" r="128" />
            <g className="mandala-petals">
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(45 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(90 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(135 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(180 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(225 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(270 240 240)" />
              <path d="M240 54c33 40 33 73 0 104-33-31-33-64 0-104Z" transform="rotate(315 240 240)" />
            </g>
            <circle cx="240" cy="240" r="86" />
            <path d="M240 167c12 26 20 35 46 47-26 12-34 20-46 46-12-26-20-34-46-46 26-12 34-21 46-47Z" transform="translate(0 26)" />
            <circle cx="240" cy="240" r="7" fill="currentColor" />
          </svg>
          <p className="hero-tagline">{t(heroTagline)}</p>
        </div>
      </Motion.section>
      <Motion.section className="section" id="pujas" {...reveal}>
        <div className="section-heading">
          <h2>{t("catalog")}</h2>
          <Link className="text-link" to="/rituals">{t("rituals")} →</Link>
        </div>
        <RitualGrid />
      </Motion.section>
      <Motion.section className="steps section" {...reveal}>
        <div className="section-heading">
          <h2>{t("how")}</h2>
          <Link to="/track" className="text-link">{t(b.track)} →</Link>
        </div>
        <ol>
          {["choose", "stepDate", "stepConfirm"].map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{index + 1}</span>
              <div><strong>{t(step)}</strong><p>{t(stepDetails[index])}</p></div>
            </li>
          ))}
        </ol>
      </Motion.section>
      <Motion.section className="reassurance section" {...reveal}>
        <div className="reassurance-intro"><p className="eyebrow">{t(["সহজ ও পরিষ্কার প্রক্রিয়া", "आसान और साफ़ प्रक्रिया", "A clear, considered process"])}</p><h2>{t(["আপনার পুজোর সিদ্ধান্ত আপনার হাতেই", "आपकी पूजा का फ़ैसला आपके हाथ में", "You stay in control of your booking"] )}</h2><p>{t(["অনুরোধ পাঠানো মানেই বুকিং নিশ্চিত নয়। সময় ও খরচ জেনে আপনার সম্মতির পর বুকিং নিশ্চিত হয়।", "अनुरोध भेजना बुकिंग की पुष्टि नहीं है। समय और खर्च जानकर आपकी सहमति के बाद बुकिंग पक्की होती है।", "A request is not an instant booking. We share the availability and quote so you can decide before confirming."])}</p></div>
        <ul>{reassurance.map((item, index) => <li key={item[2]}><span aria-hidden="true">0{index + 1}</span><strong>{t(item)}</strong></li>)}</ul>
      </Motion.section>
      <Motion.section className="locations section" {...reveal}>
        <div className="location-heading"><p className="eyebrow">{t(["আমাদের পরিষেবা এলাকা", "हमारे सेवा क्षेत्र", "Our service area"])}</p><h2>{t(["মালদার বাড়ির কাছেই", "मालदा में आपके पास", "Serving families in Malda"] )}</h2><p>{t(["ইংরেজবাজার এবং পুরাতন মালদায় পুজোর অনুরোধ জানান।", "इंग्लिश बाज़ार और पुराने मालदा में पूजा का अनुरोध भेजें।", "Request a purohit for a puja in English Bazar or Old Malda."])}</p></div>
        <div className="location-list"><div><span>01</span><strong>{t(["ইংরেজবাজার", "इंग्लिश बाज़ार", "English Bazar"])}</strong></div><div><span>02</span><strong>{t(["পুরাতন মালদা", "पुराना मालदा", "Old Malda"])}</strong></div></div>
      </Motion.section>
      <Motion.section className="faq-section section" {...reveal}>
        <div className="section-heading"><div><p className="eyebrow">{t(["জানতে চান?", "जानना चाहते हैं?", "Good to know"])}</p><h2>{t(["সাধারণ প্রশ্ন", "आम सवाल", "Common questions"])}</h2></div><Link className="text-link" to="/book">{t("book")} →</Link></div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question[2]}><summary>{t(question)}</summary><p>{t(answer)}</p></details>)}</div>
      </Motion.section>
      <Motion.section className="closing-cta section" {...reveal}>
        <p className="eyebrow">{t("coverage")}</p><h2>{t(["আপনার পুজোর দিনটি ঠিক করুন", "अपनी पूजा का दिन तय करें", "Start planning your puja"] )}</h2><p>{t(["তারিখ ও এলাকা জানান। আমরা স্থানীয় পুরোহিতের সময় মিলিয়ে জানাব।", "तारीख और इलाका बताएं। हम स्थानीय पुरोहित की उपलब्धता देखकर बताएँगे।", "Share the date and locality. We’ll check with a local purohit and get back to you."])}</p><Link className="button primary" to="/book">{t("book")} →</Link>
      </Motion.section>
    </>
  );
}
