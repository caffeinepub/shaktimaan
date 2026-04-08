import { CheckCircle2, Clock, Loader2, MapPin, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { ServiceCategory } from "../backend.d";
import { useLanguage } from "../contexts/LanguageContext";
import { HOME_CATEGORIES } from "../data/staticData";
import { useCreateBooking } from "../hooks/useQueries";

interface BookingFormProps {
  categories?: ServiceCategory[];
  onSuccess?: (bookingId: string) => void;
}

const STEP_COUNT = 3;

const STEP_LABELS = {
  en: ["Select Service", "Schedule", "Your Details"],
  hi: ["सेवा चुनें", "समय", "जानकारी"],
};

const TRACK_STEPS_EN = [
  { label: "Booking Confirmed", done: true },
  { label: "Assigning a Worker", done: false },
  { label: "Worker on the way", done: false },
  { label: "Service Complete", done: false },
];

const TRACK_STEPS_HI = [
  { label: "बुकिंग कन्फर्म", done: true },
  { label: "वर्कर असाइन हो रहा है", done: false },
  { label: "वर्कर रास्ते में", done: false },
  { label: "सेवा पूर्ण", done: false },
];

const TRACK_ICONS = [
  <CheckCircle2 key="confirmed" size={14} />,
  <Star key="assigning" size={14} />,
  <MapPin key="onway" size={14} />,
  <Clock key="complete" size={14} />,
];

export default function BookingForm({
  categories,
  onSuccess,
}: BookingFormProps) {
  const { t, language } = useLanguage();
  const createBooking = useCreateBooking();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    categoryId: "",
    serviceType: "",
    scheduledDate: "",
    location: "",
    name: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const effectiveCategories =
    categories && categories.length > 0 ? categories : HOME_CATEGORIES;

  const validate = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.categoryId)
        newErrors.categoryId =
          language === "hi" ? "श्रेणी चुनें" : "Please select a category";
      if (!formData.serviceType)
        newErrors.serviceType =
          language === "hi" ? "सेवा प्रकार चुनें" : "Please select a service type";
    }
    if (currentStep === 2) {
      if (!formData.scheduledDate)
        newErrors.scheduledDate =
          language === "hi" ? "तारीख चुनें" : "Please select a date";
      if (!formData.location.trim())
        newErrors.location =
          language === "hi" ? "पता दर्ज करें" : "Please enter your address";
    }
    if (currentStep === 3) {
      if (!formData.name.trim())
        newErrors.name =
          language === "hi" ? "नाम दर्ज करें" : "Please enter your name";
      if (!formData.phone.trim() || !/^[6-9]\d{9}$/.test(formData.phone))
        newErrors.phone =
          language === "hi"
            ? "सही फोन नंबर दर्ज करें"
            : "Please enter a valid 10-digit phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate(step)) setStep((s) => Math.min(s + 1, STEP_COUNT));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
    setErrors({});
  };

  const handleSubmit = async () => {
    if (!validate(3)) return;
    try {
      const id = BigInt(Date.now());
      await createBooking.mutateAsync({
        id,
        customerName: formData.name,
        status: "pending",
        scheduledDate: formData.scheduledDate,
        createdAt: BigInt(Date.now()),
        bookingType: "home",
        workersNeeded: 1n,
        serviceId: BigInt(formData.categoryId || 0),
        phone: formData.phone,
        location: formData.location,
      });
      const newId = `SHK-${id.toString().slice(-6)}`;
      setBookingId(newId);
      // Send to WhatsApp
      const msg = encodeURIComponent(
        `🏠 Shaktimaan Home Service Booking\nName: ${formData.name}\nPhone: ${formData.phone}\nDate: ${formData.scheduledDate}\nLocation: ${formData.location}`,
      );
      window.open(`https://wa.me/917877376457?text=${msg}`, "_blank");
      setShowConfirmation(true);
      onSuccess?.(newId);
    } catch (_e) {
      const id = `SHK-${Date.now().toString().slice(-6)}`;
      // Send to WhatsApp even on backend error
      const msg = encodeURIComponent(
        `🏠 Shaktimaan Home Service Booking\nName: ${formData.name}\nPhone: ${formData.phone}\nDate: ${formData.scheduledDate}\nLocation: ${formData.location}`,
      );
      window.open(`https://wa.me/917877376457?text=${msg}`, "_blank");
      setBookingId(id);
      setShowConfirmation(true);
      onSuccess?.(id);
    }
  };

  if (showConfirmation) {
    const trackSteps = language === "hi" ? TRACK_STEPS_HI : TRACK_STEPS_EN;
    return (
      <motion.div
        className="py-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        data-ocid="booking.success_state"
      >
        {/* Celebratory header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.1,
            }}
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
          >
            <CheckCircle2
              size={48}
              style={{ color: "oklch(0.09 0 0)" }}
              strokeWidth={2.5}
            />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold mb-1"
            style={{ color: "oklch(0.09 0 0)" }}
          >
            {t.confirmation.title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 text-sm"
          >
            {t.confirmation.message}
          </motion.p>
        </div>

        {/* Booking ID pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold"
            style={{
              backgroundColor: "oklch(0.97 0 0)",
              border: "1.5px solid oklch(0.855 0.19 88)",
            }}
          >
            <span className="text-gray-500 font-medium">
              {t.confirmation.bookingId}:
            </span>
            <span style={{ color: "oklch(0.09 0 0)" }}>{bookingId}</span>
          </div>
        </motion.div>

        {/* Track Booking card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl p-4 mb-6 border"
          style={{
            backgroundColor: "oklch(0.975 0.012 88)",
            borderColor: "oklch(0.855 0.19 88 / 0.3)",
          }}
        >
          <p
            className="text-xs font-bold uppercase tracking-widest mb-3"
            style={{ color: "oklch(0.855 0.19 88)" }}
          >
            {language === "hi" ? "बुकिंग ट्रैक करें" : "Track Your Booking"}
          </p>
          <div className="space-y-2">
            {trackSteps.map((item, idx) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: item.done
                      ? "oklch(0.855 0.19 88)"
                      : "oklch(0.92 0 0)",
                    color: item.done ? "oklch(0.09 0 0)" : "oklch(0.55 0 0)",
                  }}
                >
                  {TRACK_ICONS[idx]}
                </div>
                <span
                  className={`text-xs font-medium ${
                    item.done ? "text-gray-800" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <button
          type="button"
          onClick={() => {
            setShowConfirmation(false);
            setStep(1);
            setFormData({
              categoryId: "",
              serviceType: "",
              scheduledDate: "",
              location: "",
              name: "",
              phone: "",
            });
          }}
          className="btn-yellow w-full"
          data-ocid="booking.cancel_button"
        >
          {t.confirmation.bookAnother}
        </button>
      </motion.div>
    );
  }

  const stepLabels = STEP_LABELS[language] || STEP_LABELS.en;

  return (
    <div data-ocid="booking.panel">
      {/* Improved Progress Steps */}
      <div className="flex items-start justify-between mb-8 relative">
        {/* Connecting line layer */}
        <div className="absolute top-4 left-0 right-0 flex px-8">
          {[1, 2].map((s) => (
            <div
              key={s}
              className="flex-1 h-0.5 transition-all duration-500"
              style={{
                backgroundColor:
                  step > s ? "oklch(0.855 0.19 88)" : "oklch(0.88 0 0)",
              }}
            />
          ))}
        </div>

        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className="flex flex-col items-center z-10"
            style={{ minWidth: 64 }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 shadow-sm"
              style={{
                backgroundColor:
                  step >= s ? "oklch(0.855 0.19 88)" : "oklch(0.94 0 0)",
                color: step >= s ? "oklch(0.09 0 0)" : "oklch(0.44 0 0)",
                outline:
                  step === s ? "2.5px solid oklch(0.855 0.19 88)" : "none",
                outlineOffset: step === s ? "3px" : "0",
              }}
            >
              {step > s ? <CheckCircle2 size={16} /> : s}
            </div>
            <span
              className="text-xs font-semibold mt-1.5 text-center leading-tight"
              style={{
                color: step >= s ? "oklch(0.09 0 0)" : "oklch(0.55 0 0)",
              }}
            >
              {stepLabels[s - 1]}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Service Selection */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="booking-category"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.selectCategory}
            </label>
            <select
              id="booking-category"
              className="select-brand"
              value={formData.categoryId}
              onChange={(e) =>
                setFormData((p) => ({ ...p, categoryId: e.target.value }))
              }
              data-ocid="booking.select"
            >
              <option value="">{t.booking.selectCategory}</option>
              {effectiveCategories.map((cat) => (
                <option key={cat.id.toString()} value={cat.id.toString()}>
                  {language === "hi" ? cat.nameHi : cat.nameEn}
                </option>
              ))}
            </select>
            {errors.categoryId && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.categoryId}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="booking-service-type"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.selectType}
            </label>
            <select
              id="booking-service-type"
              className="select-brand"
              value={formData.serviceType}
              onChange={(e) =>
                setFormData((p) => ({ ...p, serviceType: e.target.value }))
              }
              data-ocid="booking.select"
            >
              <option value="">{t.booking.selectType}</option>
              <option value="installation">
                {language === "hi" ? "इंस्टॉलेशन" : "Installation"}
              </option>
              <option value="repair">
                {language === "hi" ? "मरम्मत" : "Repair"}
              </option>
              <option value="maintenance">
                {language === "hi" ? "रखरखाव" : "Maintenance"}
              </option>
              <option value="inspection">
                {language === "hi" ? "निरीक्षण" : "Inspection"}
              </option>
            </select>
            {errors.serviceType && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.serviceType}
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Step 2: Schedule */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="booking-date"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.scheduledDate}
            </label>
            <input
              id="booking-date"
              type="datetime-local"
              className="input-brand"
              value={formData.scheduledDate}
              min={new Date().toISOString().slice(0, 16)}
              onChange={(e) =>
                setFormData((p) => ({ ...p, scheduledDate: e.target.value }))
              }
              data-ocid="booking.input"
            />
            {errors.scheduledDate && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.scheduledDate}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="booking-location"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.location}
            </label>
            <textarea
              id="booking-location"
              className="textarea-brand"
              rows={3}
              placeholder={
                language === "hi" ? "घर का पूरा पता" : "Full home address"
              }
              value={formData.location}
              onChange={(e) =>
                setFormData((p) => ({ ...p, location: e.target.value }))
              }
              data-ocid="booking.textarea"
            />
            {errors.location && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.location}
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Step 3: Personal Info */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.name}
            </label>
            <input
              id="booking-name"
              type="text"
              className="input-brand"
              placeholder={t.booking.name}
              value={formData.name}
              onChange={(e) =>
                setFormData((p) => ({ ...p, name: e.target.value }))
              }
              data-ocid="booking.input"
            />
            {errors.name && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="booking-phone"
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              {t.booking.phone}
            </label>
            <input
              id="booking-phone"
              type="tel"
              className="input-brand"
              placeholder={
                language === "hi"
                  ? "10 अंकों का मोबाइल नंबर"
                  : "10-digit mobile number"
              }
              value={formData.phone}
              onChange={(e) =>
                setFormData((p) => ({ ...p, phone: e.target.value }))
              }
              data-ocid="booking.input"
            />
            {errors.phone && (
              <p
                className="text-red-500 text-xs mt-1"
                data-ocid="booking.error_state"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="btn-dark flex-1"
            data-ocid="booking.secondary_button"
          >
            {t.booking.back}
          </button>
        )}
        {step < STEP_COUNT ? (
          <button
            type="button"
            onClick={handleNext}
            className="btn-yellow flex-1"
            data-ocid="booking.primary_button"
          >
            {t.booking.next}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={createBooking.isPending}
            className="btn-yellow flex-1 flex items-center justify-center gap-2"
            data-ocid="booking.submit_button"
          >
            {createBooking.isPending && (
              <Loader2 size={16} className="animate-spin" />
            )}
            {createBooking.isPending ? t.booking.submitting : t.booking.submit}
          </button>
        )}
      </div>
    </div>
  );
}
