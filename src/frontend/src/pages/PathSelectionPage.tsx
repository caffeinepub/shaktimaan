import { ArrowRight, Building2, Home, UserCheck } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

interface PathSelectionPageProps {
  onPathSelected: (path: "home" | "business" | "worker") => void;
}

export default function PathSelectionPage({
  onPathSelected,
}: PathSelectionPageProps) {
  const { t, language } = useLanguage();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: "oklch(0.09 0 0)" }}
      data-ocid="path_selection.page"
    >
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            {/* Circular logo */}
            <div
              className="w-20 h-20 rounded-full overflow-hidden border-4 shadow-lg"
              style={{
                borderColor: "oklch(0.855 0.19 88)",
                boxShadow: "0 0 24px oklch(0.855 0.19 88 / 0.4)",
              }}
            >
              <img
                src="/assets/1775468488250-019d628e-77a6-71e5-bd10-e96591f71945.png"
                className="w-full h-full object-cover"
                alt="Shaktimaan"
              />
            </div>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-2">
            {t.pathSelect.title}
          </h1>
          <p className="text-gray-400 text-sm">
            {t.pathSelect.homeTitle} &bull; {t.pathSelect.businessTitle}
          </p>
        </div>

        {/* Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Home Services Card */}
          <motion.button
            onClick={() => onPathSelected("home")}
            className="group relative rounded-3xl overflow-hidden p-8 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400"
            style={{ backgroundColor: "oklch(0.98 0 0)" }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            data-ocid="path_selection.primary_button"
          >
            {/* Yellow accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
              style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
            />

            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
            >
              <Home size={32} style={{ color: "oklch(0.09 0 0)" }} />
            </div>

            <h2
              className="font-display font-extrabold text-2xl mb-2"
              style={{ color: "oklch(0.09 0 0)" }}
            >
              {t.pathSelect.homeTitle}
            </h2>
            <p
              className="font-bold text-base mb-3"
              style={{ color: "oklch(0.78 0.17 88)" }}
            >
              {t.pathSelect.homeTagline}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {t.pathSelect.homeDesc}
            </p>

            <div
              className="flex items-center gap-2 font-semibold"
              style={{ color: "oklch(0.09 0 0)" }}
            >
              {t.pathSelect.chooseBtn}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </motion.button>

          {/* Business Card */}
          <motion.button
            onClick={() => onPathSelected("business")}
            className="group relative rounded-3xl overflow-hidden p-8 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400 border border-white/10"
            style={{ backgroundColor: "oklch(0.16 0 0)" }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            data-ocid="path_selection.secondary_button"
          >
            {/* Yellow accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
              style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
            />

            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
            >
              <Building2 size={32} style={{ color: "oklch(0.09 0 0)" }} />
            </div>

            <h2 className="font-display font-extrabold text-2xl text-white mb-2">
              {t.pathSelect.businessTitle}
            </h2>
            <p
              className="font-bold text-base mb-3"
              style={{ color: "oklch(0.855 0.19 88)" }}
            >
              {t.pathSelect.businessTagline}
            </p>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {t.pathSelect.businessDesc}
            </p>

            <div className="flex items-center gap-2 font-semibold text-white">
              {t.pathSelect.chooseBtn}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </motion.button>
        </div>

        {/* Worker Registration Card — full width */}
        <motion.button
          onClick={() => onPathSelected("worker")}
          className="w-full group relative rounded-3xl overflow-hidden p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400"
          style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
          data-ocid="path_selection.worker_cta"
        >
          {/* Decorative shine */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, oklch(1 0 0 / 0.08) 50%, transparent 60%)",
            }}
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: "oklch(0.09 0 0 / 0.12)" }}
            >
              <UserCheck size={32} style={{ color: "oklch(0.09 0 0)" }} />
            </div>
            <div className="flex-1 text-left">
              <h2
                className="font-display font-extrabold text-2xl mb-1"
                style={{ color: "oklch(0.09 0 0)" }}
              >
                {language === "hi"
                  ? "वर्कर / पार्टनर रजिस्ट्रेशन"
                  : "Worker / Partner Registration"}
              </h2>
              <p
                className="text-sm font-medium"
                style={{ color: "oklch(0.09 0 0 / 0.65)" }}
              >
                {language === "hi"
                  ? "शक्तिमान के साथ जुड़ें — ₹500–₹1500/दिन कमाएं"
                  : "Join Shaktimaan — Earn ₹500–₹1500/day"}
              </p>
            </div>
            <div
              className="flex items-center gap-2 font-semibold flex-shrink-0"
              style={{ color: "oklch(0.09 0 0)" }}
            >
              <span>{language === "hi" ? "रजिस्टर करें" : "Register"}</span>
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}
