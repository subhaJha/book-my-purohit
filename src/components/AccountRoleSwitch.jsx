import { Link } from "react-router-dom";
import { useLanguage } from "../language";

const labels = {
  title: ["আপনি কীভাবে বুক মাই পুরোহিত ব্যবহার করবেন?", "आप बुक माय पुरोहित का उपयोग कैसे करेंगे?", "How will you use Book My Purohit?"],
  customer: ["গ্রাহক", "ग्राहक", "Customer"],
  customerHelp: ["পুজোর অনুরোধ করুন এবং বুকিংয়ের অবস্থা দেখুন।", "पूजा का अनुरोध करें और बुकिंग का हाल देखें।", "Request pujas and track your bookings."],
  purohit: ["পুরোহিত", "पुरोहित", "Purohit"],
  purohitHelp: ["আপনাকে দেওয়া পুজোর তালিকা দেখুন।", "आपको सौंपी गई पूजाएँ देखें।", "View pujas assigned to you."],
};

export default function AccountRoleSwitch({ active }) {
  const { t } = useLanguage();

  return (
    <nav className="account-role-switch" aria-label={t(labels.title)}>
      <p>{t(labels.title)}</p>
      <div className="account-role-options">
        <Link className={`account-role-option ${active === "customer" ? "is-active" : ""}`} to="/account"
          aria-current={active === "customer" ? "page" : undefined}>
          <strong>{t(labels.customer)}</strong>
          <small>{t(labels.customerHelp)}</small>
        </Link>
        <Link className={`account-role-option ${active === "purohit" ? "is-active" : ""}`} to="/purohit-portal"
          aria-current={active === "purohit" ? "page" : undefined}>
          <strong>{t(labels.purohit)}</strong>
          <small>{t(labels.purohitHelp)}</small>
        </Link>
      </div>
    </nav>
  );
}
