import { Star } from "lucide-react";
import type { Testimonial } from "../backend.d";

interface TestimonialCardProps {
  testimonial: Testimonial;
  dark?: boolean;
}

export default function TestimonialCard({
  testimonial,
  dark = false,
}: TestimonialCardProps) {
  const rating = Number(testimonial.rating);

  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-300 hover:shadow-card-hover ${
        dark ? "bg-white/5 border border-white/10" : "bg-white shadow-card"
      }`}
    >
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            fill={star <= rating ? "oklch(0.855 0.19 88)" : "transparent"}
            stroke="oklch(0.855 0.19 88)"
          />
        ))}
      </div>
      <p
        className={`text-sm leading-relaxed mb-4 ${dark ? "text-gray-300" : "text-gray-600"}`}
      >
        &ldquo;{testimonial.reviewText}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
          style={{
            backgroundColor: "oklch(0.855 0.19 88)",
            color: "oklch(0.09 0 0)",
          }}
        >
          {testimonial.authorName.charAt(0)}
        </div>
        <div>
          <p
            className={`font-semibold text-sm ${dark ? "text-white" : "text-gray-900"}`}
          >
            {testimonial.authorName}
          </p>
          <p className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
            Verified Customer
          </p>
        </div>
      </div>
    </div>
  );
}
