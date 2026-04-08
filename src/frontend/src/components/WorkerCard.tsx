import { Star } from "lucide-react";
import type { Worker } from "../backend.d";
import { useLanguage } from "../contexts/LanguageContext";
import { WORKER_IMAGES } from "../data/staticData";

interface WorkerCardProps {
  worker: Worker;
  onBook?: (worker: Worker) => void;
  dark?: boolean;
}

export default function WorkerCard({
  worker,
  onBook,
  dark = false,
}: WorkerCardProps) {
  const { t, language } = useLanguage();
  const imageSrc = WORKER_IMAGES[worker.nameEn];
  const name = language === "hi" ? worker.nameHi : worker.nameEn;

  return (
    <div
      className={`rounded-2xl p-5 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 ${
        dark ? "bg-white/5 border border-white/10" : "bg-white shadow-card"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={name}
              className="w-16 h-16 rounded-full object-cover border-2"
              style={{ borderColor: "oklch(0.855 0.19 88)" }}
            />
          ) : (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold border-2"
              style={{
                backgroundColor: "oklch(0.855 0.19 88)",
                color: "oklch(0.09 0 0)",
                borderColor: "oklch(0.855 0.19 88)",
              }}
            >
              {worker.nameEn.charAt(0)}
            </div>
          )}
          {worker.available && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className={`font-bold text-sm truncate ${dark ? "text-white" : "text-gray-900"}`}
          >
            {name}
          </h3>
          <p
            className={`text-xs mt-0.5 truncate ${dark ? "text-gray-400" : "text-gray-500"}`}
          >
            {worker.role}
          </p>
          <div className="flex items-center gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                fill={
                  star <= Math.round(worker.rating)
                    ? "oklch(0.855 0.19 88)"
                    : "transparent"
                }
                stroke="oklch(0.855 0.19 88)"
              />
            ))}
            <span
              className={`text-xs ml-1 font-semibold ${dark ? "text-gray-300" : "text-gray-700"}`}
            >
              {worker.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
      {onBook && worker.available && (
        <button
          type="button"
          onClick={() => onBook(worker)}
          className="btn-yellow w-full mt-4 text-sm py-2"
          data-ocid="worker.primary_button"
        >
          {t.home.bookWorker}
        </button>
      )}
    </div>
  );
}
