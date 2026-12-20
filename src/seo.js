export const siteUrl = "https://book-my-purohit.vercel.app";
export const socialImage = `${siteUrl}/og-puja.webp`;
const locale = { bn: "bn_IN", hi: "hi_IN", en: "en_IN" };

export const pages = {
  "/": {
    title: [
      "বাড়ির পুজোর জন্য পুরোহিত | বুক মাই পুরোহিত, মালদা",
      "घर की पूजा के लिए पुरोहित | बुक माय पुरोहित, मालदा",
      "Purohit for Home Puja in Malda | Book My Purohit",
    ],
    description: [
      "ইংরেজবাজার ও পুরাতন মালদায় গৃহপ্রবেশ, অন্নপ্রাশন ও বাড়ির পুজোর জন্য পুরোহিতের অনুরোধ করুন। পুজো, তারিখ ও এলাকা জানান; খরচে সম্মতির পর বুকিং নিশ্চিত হয়।",
      "इंग्लिश बाज़ार और पुराने मालदा में गृह प्रवेश, अन्नप्राशन और घर की पूजा के लिए पुरोहित का अनुरोध करें। पूजा, तारीख और इलाका बताएं; खर्च स्वीकार करने पर बुकिंग पक्की होती है।",
      "Request a purohit for griha pravesh, annaprashan and home pujas in English Bazar and Old Malda. Share your puja, date and area, then confirm after reviewing the quote.",
    ],
    indexable: true,
  },
  "/about": {
    title: [
      "বুক মাই পুরোহিত সম্পর্কে | মালদায় পুজোর অনুরোধ",
      "बुक माय पुरोहित के बारे में | मालदा में पूजा अनुरोध",
      "About Book My Purohit | Puja Requests in Malda",
    ],
    description: [
      "বুক মাই পুরোহিত কীভাবে ইংরেজবাজার ও পুরাতন মালদায় বাড়ির পুজো এবং ধর্মীয় অনুষ্ঠানের জন্য পুরোহিতের অনুরোধ সহজ করে, জানুন।",
      "जानें कि बुक माय पुरोहित इंग्लिश बाज़ार और पुराने मालदा में घर की पूजा और धार्मिक आयोजनों के लिए पुरोहित का अनुरोध कैसे आसान बनाता है।",
      "Learn how Book My Purohit helps families request a purohit for home pujas and religious ceremonies in English Bazar and Old Malda.",
    ],
    indexable: true,
  },
  "/rituals": {
    title: [
      "মালদায় বাড়ির পুজো ও ধর্মীয় অনুষ্ঠান | বুক মাই পুরোহিত",
      "मालदा में घर की पूजा और धार्मिक संस्कार | बुक माय पुरोहित",
      "Home Puja and Hindu Ceremonies in Malda | Book My Purohit",
    ],
    description: [
      "গৃহপ্রবেশ, অন্নপ্রাশন, লক্ষ্মীপুজো, সরস্বতীপুজো এবং আরও পুজোর জন্য ইংরেজবাজার ও পুরাতন মালদায় পুরোহিতের অনুরোধ পাঠান।",
      "गृह प्रवेश, अन्नप्राशन, लक्ष्मी पूजा, सरस्वती पूजा और अन्य पूजाओं के लिए इंग्लिश बाज़ार और पुराने मालदा में पुरोहित का अनुरोध भेजें।",
      "Explore griha pravesh, annaprashan, Lakshmi Puja, Saraswati Puja and other ceremonies, then request a purohit in English Bazar or Old Malda.",
    ],
    indexable: true,
  },
  "/purohits": {
    title: [
      "মালদায় পুজোর জন্য পুরোহিতের অনুরোধ | বুক মাই পুরোহিত",
      "मालदा में पूजा के लिए पुरोहित का अनुरोध | बुक माय पुरोहित",
      "Request a Purohit in Malda | Book My Purohit",
    ],
    description: [
      "আপনার পুজো, তারিখ ও এলাকা জানান। বুক মাই পুরোহিত ইংরেজবাজার ও পুরাতন মালদায় স্থানীয় পুরোহিতের সময় মিলিয়ে খরচ জানায়।",
      "अपनी पूजा, तारीख और इलाका बताएं। बुक माय पुरोहित इंग्लिश बाज़ार और पुराने मालदा में स्थानीय पुरोहित की उपलब्धता देखकर खर्च बताएगा।",
      "Share your puja, date and area. Book My Purohit checks local availability and shares the quote for English Bazar and Old Malda.",
    ],
    indexable: true,
  },
};

const privatePage = {
  title: ["বুক মাই পুরোহিত | মালদায় পুজোর অনুরোধ", "बुक माय पुरोहित | मालदा में पूजा अनुरोध", "Book My Purohit | Puja Requests in Malda"],
  description: ["বুক মাই পুরোহিতের পুজো অনুরোধ পরিষেবা।", "बुक माय पुरोहित की पूजा अनुरोध सेवा।", "Book My Purohit puja request service."],
  indexable: false,
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(path) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.append(element);
  }
  element.href = `${siteUrl}${path}`;
}

function setStructuredData(path) {
  const existing = document.getElementById("site-structured-data");
  if (path !== "/") {
    existing?.remove();
    return;
  }

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Book My Purohit",
      url: siteUrl,
      description: "A service for requesting purohits for home pujas and Hindu ceremonies in Malda.",
      areaServed: ["English Bazar, Malda, West Bengal", "Old Malda, West Bengal"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Book My Purohit",
      url: siteUrl,
      inLanguage: ["bn-IN", "hi-IN", "en-IN"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ];

  const element = existing || document.createElement("script");
  element.id = "site-structured-data";
  element.type = "application/ld+json";
  element.textContent = JSON.stringify(schema);
  if (!existing) document.head.append(element);
}

export function applyPageSEO(pathname, language) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const canonicalPath = path.startsWith("/purohit/") ? "/purohits" : path;
  const page = pages[canonicalPath] ?? privatePage;
  const index = { bn: 0, hi: 1, en: 2 }[language] ?? 0;
  const title = page.title[index];
  const description = page.description[index];

  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", page.indexable ? "index,follow" : "noindex,follow");
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "Book My Purohit");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", `${siteUrl}${canonicalPath}`);
  setMeta("property", "og:locale", locale[language] ?? locale.bn);
  setMeta("property", "og:image", socialImage);
  setMeta("property", "og:image:alt", "Puja ceremony and offerings for Book My Purohit");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", socialImage);
  if (page.indexable) setCanonical(canonicalPath);
  else document.head.querySelector('link[rel="canonical"]')?.remove();
  setStructuredData(path);
}
