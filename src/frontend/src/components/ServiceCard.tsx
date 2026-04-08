import type { ServiceCategory } from "../backend.d";
import { useLanguage } from "../contexts/LanguageContext";

interface ServiceCardProps {
  category: ServiceCategory;
  dark?: boolean;
  onClick?: () => void;
}

export default function ServiceCard({
  category,
  dark = false,
  onClick,
}: ServiceCardProps) {
  const { language } = useLanguage();
  const name = language === "hi" ? category.nameHi : category.nameEn;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 w-full ${
        dark
          ? "bg-white/5 border border-white/10 hover:bg-white/10"
          : "bg-white shadow-card"
      }`}
      data-ocid="service.button"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-3 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
      >
        {category.icon}
      </div>
      <p
        className={`text-sm font-semibold ${dark ? "text-white" : "text-gray-900"}`}
      >
        {name}
      </p>
    </button>
  );
}
