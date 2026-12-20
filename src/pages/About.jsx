import { Link } from "react-router-dom";
import { useLanguage } from "../language";

const about = {
  eyebrow: ["আমাদের সম্পর্কে", "हमारे बारे में", "About Book My Purohit"],
  title: ["পুজোর অনুরোধ পাঠানো হোক সহজে", "पूजा का अनुरोध करना हो आसान", "A simpler way to request a purohit"],
  description: [
    "Book My Purohit পরিবারগুলিকে বাড়ির পুজো ও ধর্মীয় অনুষ্ঠানের জন্য পুরোহিতের অনুরোধ পাঠাতে সাহায্য করে। পুজো, তারিখ ও এলাকা জানালে আমরা স্থানীয় পুরোহিতের সময় মিলিয়ে জানাই।",
    "Book My Purohit परिवारों को घर की पूजा और धार्मिक आयोजनों के लिए पुरोहित का अनुरोध भेजने में मदद करता है। पूजा, तारीख और इलाका बताएं; हम स्थानीय पुरোহিত की उपलब्धता देखकर बताएँगे।",
    "Book My Purohit helps families request a purohit for home pujas and religious ceremonies. Share the puja, date and locality, and we’ll check availability with a local purohit.",
  ],
  serviceArea: ["পরিষেবা এলাকা", "सेवा क्षेत्र", "Service area"],
  locations: ["ইংরেজবাজার ও পুরাতন মালদা", "इंग्लिश बाज़ार और पुराना मालदा", "English Bazar and Old Malda"],
  process: [
    "অনুরোধ পাঠালেই বুকিং নিশ্চিত হয় না। পুরোহিতের সময় ও খরচ জানানো হয়; আপনার সম্মতির পর বুকিং নিশ্চিত করা হয়।",
    "अनुरोध भेजने से बुकिंग पक्की नहीं होती। पहले पुरोहित की उपलब्धता और खर्च बताया जाता है; आपकी सहमति के बाद बुकिंग पक्की होती है।",
    "Sending a request does not confirm a booking. We first check availability and share the quote; the booking is confirmed after you agree.",
  ],
  founderLabel: ["প্রতিষ্ঠাতা ও CEO", "संस्थापक और CEO", "Founder & CEO"],
  createdBy: ["তৈরি করেছেন", "निर्माता", "Created by"],
  portfolio: ["ব্যক্তিগত ওয়েবসাইট দেখুন", "पोर्टफ़ोलियो देखें", "Visit portfolio"],
  request: ["পুজোর অনুরোধ পাঠান", "पूजा का अनुरोध भेजें", "Request a puja"],
};

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="narrow page-section about-page">
      <p className="eyebrow">{t(about.eyebrow)}</p>
      <h1>{t(about.title)}</h1>
      <p className="about-lead">{t(about.description)}</p>
      <div className="about-details">
        <article className="about-fact about-service">
          <span>{t(about.serviceArea)}</span>
          <strong>{t(about.locations)}</strong>
          <p>{t(about.process)}</p>
        </article>
        <article className="about-fact about-founder">
          <span>{t(about.founderLabel)}</span>
          <strong>Subha Jha</strong>
          <small>{t(about.createdBy)} Subha Jha</small>
          <a href="https://subha-protfolio.vercel.app/" target="_blank" rel="noreferrer">{t(about.portfolio)} ↗</a>
        </article>
      </div>
      <Link className="button primary standalone" to="/book">{t(about.request)} →</Link>
    </section>
  );
}
