import { motion } from "motion/react";
import { useRef } from "react";
import type { Worker } from "../backend.d";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import WorkerCard from "../components/WorkerCard";
import { useLanguage } from "../contexts/LanguageContext";
import {
  HOME_CATEGORIES,
  STATIC_TESTIMONIALS_HOME,
  STATIC_WORKERS,
} from "../data/staticData";
import {
  useServiceCategories,
  useTestimonials,
  useWorkers,
} from "../hooks/useQueries";

interface HomeServicesPageProps {
  onPathChange: () => void;
}

export default function HomeServicesPage({
  onPathChange,
}: HomeServicesPageProps) {
  const { t, language } = useLanguage();
  const bookingRef = useRef<HTMLDivElement>(null);

  const { data: backendWorkers } = useWorkers();
  const { data: backendCategories } = useServiceCategories("home");
  const { data: backendTestimonials } = useTestimonials("home");

  const workers: Worker[] =
    backendWorkers && backendWorkers.length > 0
      ? backendWorkers
      : STATIC_WORKERS;
  const categories =
    backendCategories && backendCategories.length > 0
      ? backendCategories
      : HOME_CATEGORIES;
  const testimonials =
    backendTestimonials && backendTestimonials.length > 0
      ? backendTestimonials
      : STATIC_TESTIMONIALS_HOME;

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const steps = [
    { num: 1, title: t.home.step1Title, desc: t.home.step1Desc, icon: "🔍" },
    { num: 2, title: t.home.step2Title, desc: t.home.step2Desc, icon: "📅" },
    { num: 3, title: t.home.step3Title, desc: t.home.step3Desc, icon: "🙌" },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.98 0 0)" }}
    >
      <Header theme="home" onPathChange={onPathChange} />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{ backgroundColor: "oklch(0.09 0 0)" }}
          data-ocid="home.section"
        >
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <p className="eyebrow-label mb-4">{t.home.heroTagline}</p>
                <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                  {t.home.heroTitle}
                </h1>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  {t.home.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="btn-yellow text-base px-8 py-4"
                    data-ocid="home.primary_button"
                  >
                    {t.home.bookNow}
                  </button>
                  <a
                    href="#how-it-works"
                    className="btn-dark text-base px-8 py-4"
                    data-ocid="home.secondary_button"
                  >
                    {t.home.learnMore}
                  </a>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="hidden lg:block"
              >
                <img
                  src="/assets/generated/hero-home-services.dim_800x500.jpg"
                  alt="Home Services"
                  className="rounded-2xl w-full object-cover shadow-2xl"
                  loading="eager"
                />
              </motion.div>
            </div>
          </div>
          {/* Wave divider */}
          <div
            className="absolute bottom-0 left-0 right-0 h-8"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.98 0 0))",
            }}
          />
        </section>

        {/* Service Categories */}
        <section
          id="services"
          className="py-16 md:py-20"
          data-ocid="services.section"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.home.categoriesTitle}</p>
              <h2
                className="section-heading mb-3"
                style={{ color: "oklch(0.09 0 0)" }}
              >
                {t.home.categoriesSubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ServiceCard category={cat} onClick={scrollToBooking} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-16 md:py-20"
          style={{ backgroundColor: "oklch(0.09 0 0)" }}
          data-ocid="how_it_works.section"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.home.howWorksTitle}</p>
              <h2 className="section-heading text-white mb-3">
                {t.home.howWorksSubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4"
                    style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3"
                    style={{
                      backgroundColor: "oklch(0.18 0 0)",
                      color: "oklch(0.855 0.19 88)",
                    }}
                  >
                    Step {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workers */}
        <section className="py-16 md:py-20" data-ocid="workers.section">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.home.workersTitle}</p>
              <h2
                className="section-heading mb-3"
                style={{ color: "oklch(0.09 0 0)" }}
              >
                {t.home.workersSubtitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {workers.slice(0, 4).map((worker, i) => (
                <motion.div
                  key={worker.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-ocid={`workers.item.${i + 1}`}
                >
                  <WorkerCard worker={worker} onBook={scrollToBooking as any} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section
          id="booking"
          className="py-16 md:py-20"
          style={{ backgroundColor: "oklch(0.97 0 0)" }}
          ref={bookingRef}
          data-ocid="booking.section"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <div className="text-center mb-10">
                <p className="eyebrow-label mb-2">{t.nav.bookNow}</p>
                <h2
                  className="section-heading mb-2"
                  style={{ color: "oklch(0.09 0 0)" }}
                >
                  {t.booking.title}
                </h2>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-card">
                <BookingForm categories={categories} />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-20" data-ocid="testimonials.section">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="eyebrow-label mb-2">{t.home.testimonialsTitle}</p>
              <h2
                className="section-heading mb-3"
                style={{ color: "oklch(0.09 0 0)" }}
              >
                {t.home.testimonialsSubtitle}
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
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <TestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose section */}
        <section
          className="py-16 md:py-20"
          style={{ backgroundColor: "oklch(0.09 0 0)" }}
          id="contact"
        >
          <div className="container mx-auto px-4 text-center">
            <p className="eyebrow-label mb-4">
              {language === "hi" ? "शक्तिमान क्यों चुनें?" : "Why Choose Shaktimaan?"}
            </p>
            <h2 className="section-heading text-white mb-4">
              {language === "hi"
                ? "करोड़ों ग्राहकों का भरोसा"
                : "Trusted by Millions"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {[
                {
                  num: "2M+",
                  label: language === "hi" ? "संतुष्ट ग्राहक" : "Happy Customers",
                },
                {
                  num: "50K+",
                  label:
                    language === "hi" ? "वेरिफाइड वर्कर" : "Verified Workers",
                },
                { num: "500+", label: language === "hi" ? "शहर" : "Cities" },
                {
                  num: "4.9★",
                  label: language === "hi" ? "औसत रेटिंग" : "Avg Rating",
                },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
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
