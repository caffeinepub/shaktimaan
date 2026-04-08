import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

interface ComingSoonPopupProps {
  isOpen: boolean;
  languageName: string;
  onClose: () => void;
}

export default function ComingSoonPopup({
  isOpen,
  languageName,
  onClose,
}: ComingSoonPopupProps) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-ocid="coming_soon.modal"
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center"
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
              data-ocid="coming_soon.close_button"
            >
              <X size={20} className="text-gray-500" />
            </button>

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"
              style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
            >
              🚀
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {languageName} — {t.langSelect.comingSoon}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {t.langSelect.comingSoonMsg}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="btn-yellow w-full"
              data-ocid="coming_soon.confirm_button"
            >
              {t.langSelect.closeBtn}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
