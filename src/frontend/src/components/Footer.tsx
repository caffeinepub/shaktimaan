import { Link } from "@tanstack/react-router";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const { t, language } = useLanguage();
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  const serviceLinks = [
    language === "hi" ? "बिजली मिस्त्री" : "Electrician",
    language === "hi" ? "प्लम्बर" : "Plumber",
    language === "hi" ? "एसी मरम्मत" : "AC Repair",
    language === "hi" ? "सफाई" : "Cleaning",
    language === "hi" ? "पेंटिंग" : "Painting",
  ];

  return (
    <footer style={{ backgroundColor: "oklch(0.07 0 0)" }}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              {/* Circular logo */}
              <div
                className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2"
                style={{ borderColor: "oklch(0.855 0.19 88)" }}
              >
                <img
                  src="/assets/1775468488250-019d628e-77a6-71e5-bd10-e96591f71945.png"
                  alt="Shaktimaan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl text-white block">
                  Shaktimaan
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: "oklch(0.855 0.19 88)" }}
                >
                  Shaktimaan Services
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              {language === "hi"
                ? "घर और बिजनेस के लिए भारत का सबसे भरोसेमंद सर्विस प्लेटयॉर्म।"
                : "India's most trusted service platform for home and business."}
            </p>
            <div className="flex gap-3">
              {(
                [
                  { Icon: SiFacebook, label: "Facebook" },
                  { Icon: SiInstagram, label: "Instagram" },
                  { Icon: SiX, label: "X" },
                  { Icon: SiYoutube, label: "YouTube" },
                ] as const
              ).map(({ Icon, label }) => (
                <a
                  key={label}
                  href={`https://www.${label.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-black transition-all duration-200"
                  style={{ backgroundColor: "oklch(0.18 0 0)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.855 0.19 88)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.18 0 0)";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.855 0.19 88)" }}
            >
              {t.common.footerServices}
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.855 0.19 88)" }}
            >
              {t.common.footerCompany}
            </h4>
            <ul className="space-y-2.5">
              {[t.common.aboutUs, t.common.careers, t.common.blog].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.855 0.19 88)" }}
            >
              {t.common.footerContact}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>{t.common.address}</li>
              <li>
                <a
                  href={`tel:${t.common.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {t.common.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${t.common.email}`}
                  className="hover:text-white transition-colors"
                >
                  {t.common.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "oklch(0.18 0 0)" }}
        >
          <p className="text-xs text-gray-500">
            &copy; {year} Shaktimaan. {t.common.copyright}
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            ❤️ {t.common.builtWith}
          </a>
          <div className="flex gap-4">
            {[t.common.termsOfService, t.common.privacyPolicy].map((item) => (
              <Link
                key={item}
                to="/"
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
