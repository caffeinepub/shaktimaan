import { motion } from "motion/react";
import BulkBookingForm from "../components/BulkBookingForm";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import { useLanguage } from "../contexts/LanguageContext";
import {
  BUSINESS_CATEGORIES,
  STATIC_TESTIMONIALS_BUSINESS,
} from "../data/staticData";
import { useTestimonials } from "../hooks/useQueries";

interface BusinessPageProps {
  onPathChange: () => void;
}

export default function BusinessPage({ onPathChange }: BusinessPageProps) {
  const { t, language } = useLanguage();
  const { data: backendTestimonials } = useTestimonials("business");
  const testimonials =
    backendTestimonials && backendTestimonials.length > 0
      ? backendTestimonials
      : STATIC_TESTIMONIALS_BUSINESS;

  const whyCards = [
    { icon: "✅", title: t.business.why1Title, desc: t.business.why1Desc },
    { icon: "👥", title: t.business.why2Title, desc: t.business.why2Desc },
    { icon: "🌟", title: t.business.why3Title, desc: t.business.why3Desc },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.09 0 0)" }}
    >
      <Header theme="business" onPathChange={onPathChange} />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{ backgroundColor: "oklch(0.07 0 0)" }}
          data-ocid="business.section"
        >
          {/* Yellow grid overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.855 0.19 88) 1px, transparent 1px), linear-gradient(90deg, oklch(0.855 0.19 88) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="container mx-auto px-4 py-16 md:py-28 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <p className="eyebrow-label mb-4">{t.business.heroTagline}</p>
                <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                  {t.business.heroTitle}
                </h1>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  {t.business.heroSubtitle}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("bulk-booking")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-yellow text-base px-8 py-4"
                  data-ocid="business.primary_button"
                >
                  {t.business.getQuote}
                </button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="hidden lg:block"
              >
                <img
                  src="/assets/generated/hero-business.dim_800x500.jpg"
                  alt="Business Services"
                  className="rounded-2xl w-full object-cover shadow-2xl"
                  loading="eager"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Categories */}
        <section
          id="services"
          className="py-16 md:py-20"
          data-ocid="business_services.section"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.business.categoriesTitle}</p>
              <h2 className="section-heading text-white mb-3">
                {t.business.categoriesSubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {BUSINESS_CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <ServiceCard category={cat} dark />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section
          className="py-16 md:py-20"
          style={{ backgroundColor: "oklch(0.07 0 0)" }}
          data-ocid="why_choose.section"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.business.whyTitle}</p>
              <h2 className="section-heading text-white mb-3">
                {t.business.whySubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {whyCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="rounded-2xl p-7 border border-white/10"
                  style={{ backgroundColor: "oklch(0.12 0 0)" }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                    style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
                  >
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk Booking Form */}
        <section
          id="bulk-booking"
          className="py-16 md:py-20"
          data-ocid="bulk_booking.section"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <p className="eyebrow-label mb-2">
                  {language === "hi" ? "बल्क बुकिंग" : "Bulk Booking"}
                </p>
                <h2 className="section-heading text-white mb-2">
                  {t.business.getQuote}
                </h2>
              </div>
              <div
                className="rounded-3xl p-8 border border-white/10"
                style={{ backgroundColor: "oklch(0.12 0 0)" }}
              >
                <BulkBookingForm />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          className="py-16 md:py-20"
          data-ocid="business_testimonials.section"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">
                {t.business.testimonialsTitle}
              </p>
              <h2 className="section-heading text-white mb-3">
                {t.business.testimonialsSubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-ocid={`business_testimonials.item.${i + 1}`}
                >
                  <TestimonialCard testimonial={testimonial} dark />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section
          className="py-16 md:py-20"
          style={{ backgroundColor: "oklch(0.07 0 0)" }}
        >
          <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                {
                  num: "10K+",
                  label:
                    language === "hi" ? "उद्यम ग्राहक" : "Enterprise Clients",
                },
                {
                  num: "1M+",
                  label: language === "hi" ? "काम पूरे हुए" : "Jobs Completed",
                },
                {
                  num: "100+",
                  label: language === "hi" ? "शहर" : "Cities Served",
                },
                {
                  num: "99%",
                  label: language === "hi" ? "संतुष्टि" : "Satisfaction Rate",
                },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="font-display font-extrabold text-4xl md:text-5xl mb-2"
                    style={{ color: "oklch(0.855 0.19 88)" }}
                  >
                    {stat.num}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
