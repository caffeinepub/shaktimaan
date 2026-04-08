import { motion } from "motion/react";
import { useState } from "react";
import ComingSoonPopup from "../components/ComingSoonPopup";
import ShieldLogo from "../components/ShieldLogo";
import { useLanguage } from "../contexts/LanguageContext";
import type { Language } from "../contexts/LanguageContext";
import { INDIAN_LANGUAGES } from "../data/staticData";

interface LanguageSelectionPageProps {
  onLanguageSelected: (lang: Language) => void;
}

export default function LanguageSelectionPage({
  onLanguageSelected,
}: LanguageSelectionPageProps) {
  const { language, setLanguage } = useLanguage();
  const [comingSoon, setComingSoon] = useState<{ open: boolean; name: string }>(
    { open: false, name: "" },
  );

  const handleSelect = (code: string, name: string, functional: boolean) => {
    if (!functional) {
      setComingSoon({ open: true, name });
      return;
    }
    const lang = code as Language;
    setLanguage(lang);
    onLanguageSelected(lang);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: "oklch(0.09 0 0)" }}
      data-ocid="language_selection.page"
    >
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo + Title */}
        <div className="text-center mb-10">
          <motion.div
            className="flex justify-center mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 300,
              damping: 25,
            }}
          >
            <ShieldLogo size={80} />
          </motion.div>
          <h1 className="font-display font-extrabold text-4xl text-white mb-1">
            Shaktimaan
          </h1>
          <p
            className="text-sm font-medium"
            style={{ color: "oklch(0.855 0.19 88)" }}
          >
            Shaktimaan Services
          </p>
        </div>

        {/* White Card */}
        <motion.div
          className="bg-white rounded-3xl p-8 shadow-2xl"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <p className="text-center text-gray-600 text-sm mb-2">
            Please select your preferred language
          </p>
          <p className="text-center text-gray-600 text-sm mb-6">
            कृपया अपनी पसंदीदा भाषा चुनें
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {INDIAN_LANGUAGES.map((lang, idx) => (
              <motion.button
                key={lang.code}
                onClick={() =>
                  handleSelect(lang.code, lang.name, lang.functional)
                }
                className={`relative rounded-xl py-3 px-2 text-sm font-semibold transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  lang.functional
                    ? "text-black shadow-md hover:shadow-lg"
                    : "text-gray-600 bg-gray-100 hover:bg-gray-200"
                }`}
                style={
                  lang.functional
                    ? ({
                        backgroundColor: "oklch(0.855 0.19 88)",
                        "--tw-ring-color": "oklch(0.855 0.19 88)",
                      } as React.CSSProperties)
                    : {}
                }
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
                data-ocid="language_selection.button"
              >
                <span className="block text-center leading-tight">
                  {lang.name}
                </span>
                {!lang.functional && (
                  <span className="block text-center text-xs mt-0.5 opacity-60">
                    {language === "hi" ? "जल्द आ रहा" : "Soon"}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <ComingSoonPopup
        isOpen={comingSoon.open}
        languageName={comingSoon.name}
        onClose={() => setComingSoon({ open: false, name: "" })}
      />
    </div>
  );
}
