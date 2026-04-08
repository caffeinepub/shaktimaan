import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { BUSINESS_CATEGORIES } from "../data/staticData";
import { useCreateBooking } from "../hooks/useQueries";

export default function BulkBookingForm() {
  const { t, language } = useLanguage();
  const createBooking = useCreateBooking();

  const [formData, setFormData] = useState({
    businessName: "",
    contactPerson: "",
    phone: "",
    services: [] as string[],
    workersNeeded: "5",
    startDate: "",
    location: "",
    specialReq: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.businessName.trim())
      newErrors.businessName =
        language === "hi" ? "बिजनेस का नाम दर्ज करें" : "Enter business name";
    if (!formData.contactPerson.trim())
      newErrors.contactPerson =
        language === "hi"
          ? "संपर्क व्यक्ति का नाम दर्ज करें"
          : "Enter contact person name";
    if (!formData.phone.trim() || !/^[6-9]\d{9}$/.test(formData.phone))
      newErrors.phone =
        language === "hi" ? "सही फोन नंबर" : "Enter valid phone number";
    if (formData.services.length === 0)
      newErrors.services =
        language === "hi" ? "कम से कम एक सेवा चुनें" : "Select at least one service";
    if (!formData.startDate)
      newErrors.startDate =
        language === "hi" ? "शुरू तारीख चुनें" : "Select start date";
    if (!formData.location.trim())
      newErrors.location = language === "hi" ? "पता दर्ज करें" : "Enter address";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleServiceToggle = (svc: string) => {
    setFormData((p) => ({
      ...p,
      services: p.services.includes(svc)
        ? p.services.filter((s) => s !== svc)
        : [...p.services, svc],
    }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      const id = BigInt(Date.now());
      await createBooking.mutateAsync({
        id,
        customerName: `${formData.businessName} - ${formData.contactPerson}`,
        status: "pending",
        scheduledDate: formData.startDate,
        createdAt: BigInt(Date.now()),
        bookingType: "business",
        workersNeeded: BigInt(Number(formData.workersNeeded) || 1),
        serviceId: 0n,
        phone: formData.phone,
        location: formData.location,
      });
      setBookingId(`BIZ-${id.toString().slice(-6)}`);
      // Send to WhatsApp
      const msg = encodeURIComponent(
        `🏢 Shaktimaan Business Enquiry\nName: ${formData.contactPerson}\nPhone: ${formData.phone}\nService: ${formData.services.join(", ")}\nWorkers: ${formData.workersNeeded}\nLocation: ${formData.location}`,
      );
      window.open(`https://wa.me/917877376457?text=${msg}`, "_blank");
      setShowConfirmation(true);
    } catch {
      setBookingId(`BIZ-${Date.now().toString().slice(-6)}`);
      // Send to WhatsApp even on backend error
      const msg = encodeURIComponent(
        `🏢 Shaktimaan Business Enquiry\nName: ${formData.contactPerson}\nPhone: ${formData.phone}\nService: ${formData.services.join(", ")}\nWorkers: ${formData.workersNeeded}\nLocation: ${formData.location}`,
      );
      window.open(`https://wa.me/917877376457?text=${msg}`, "_blank");
      setShowConfirmation(true);
    }
  };

  if (showConfirmation) {
    return (
      <motion.div
        className="text-center py-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        data-ocid="bulk_booking.success_state"
      >
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: "oklch(0.855 0.19 88)" }}
        >
          <CheckCircle2 size={40} className="text-black" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">
          {t.confirmation.title}
        </h3>
        <p className="text-gray-400 mb-4">{t.confirmation.message}</p>
        <p className="font-semibold text-white">
          {t.confirmation.bookingId}:{" "}
          <span style={{ color: "oklch(0.855 0.19 88)" }}>{bookingId}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            setShowConfirmation(false);
            setFormData({
              businessName: "",
              contactPerson: "",
              phone: "",
              services: [],
              workersNeeded: "5",
              startDate: "",
              location: "",
              specialReq: "",
            });
          }}
          className="btn-yellow mt-6"
          data-ocid="bulk_booking.cancel_button"
        >
          {t.confirmation.bookAnother}
        </button>
      </motion.div>
    );
  }

  const inputClass =
    "w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors";

  return (
    <div className="space-y-5" data-ocid="bulk_booking.panel">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="bulk-business-name"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.businessName}
          </label>
          <input
            id="bulk-business-name"
            type="text"
            className={inputClass}
            placeholder={
              language === "hi" ? "कंपनी का नाम" : "Company / Hotel / School"
            }
            value={formData.businessName}
            onChange={(e) =>
              setFormData((p) => ({ ...p, businessName: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
          {errors.businessName && (
            <p
              className="text-yellow-400 text-xs mt-1"
              data-ocid="bulk_booking.error_state"
            >
              {errors.businessName}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="bulk-contact"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.contactPerson}
          </label>
          <input
            id="bulk-contact"
            type="text"
            className={inputClass}
            placeholder={
              language === "hi" ? "संपर्क व्यक्ति" : "Contact Person Name"
            }
            value={formData.contactPerson}
            onChange={(e) =>
              setFormData((p) => ({ ...p, contactPerson: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
          {errors.contactPerson && (
            <p
              className="text-yellow-400 text-xs mt-1"
              data-ocid="bulk_booking.error_state"
            >
              {errors.contactPerson}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="bulk-phone"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.phone}
          </label>
          <input
            id="bulk-phone"
            type="tel"
            className={inputClass}
            placeholder="10-digit phone number"
            value={formData.phone}
            onChange={(e) =>
              setFormData((p) => ({ ...p, phone: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
          {errors.phone && (
            <p
              className="text-yellow-400 text-xs mt-1"
              data-ocid="bulk_booking.error_state"
            >
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="bulk-workers"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.workersNeeded}
          </label>
          <input
            id="bulk-workers"
            type="number"
            min="1"
            max="500"
            className={inputClass}
            value={formData.workersNeeded}
            onChange={(e) =>
              setFormData((p) => ({ ...p, workersNeeded: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
        </div>
      </div>

      <div>
        <p className="block text-sm font-medium text-gray-300 mb-2">
          {language === "hi" ? "सेवाएं चुनें" : "Select Services"}
        </p>
        <div className="flex flex-wrap gap-2">
          {BUSINESS_CATEGORIES.map((cat) => (
            <button
              key={cat.id.toString()}
              type="button"
              onClick={() => handleServiceToggle(cat.nameEn)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                formData.services.includes(cat.nameEn)
                  ? "text-black"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
              style={
                formData.services.includes(cat.nameEn)
                  ? { backgroundColor: "oklch(0.855 0.19 88)" }
                  : {}
              }
              data-ocid="bulk_booking.toggle"
            >
              {cat.icon} {language === "hi" ? cat.nameHi : cat.nameEn}
            </button>
          ))}
        </div>
        {errors.services && (
          <p
            className="text-yellow-400 text-xs mt-1"
            data-ocid="bulk_booking.error_state"
          >
            {errors.services}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="bulk-start-date"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.dateRange}
          </label>
          <input
            id="bulk-start-date"
            type="date"
            className={inputClass}
            min={new Date().toISOString().split("T")[0]}
            value={formData.startDate}
            onChange={(e) =>
              setFormData((p) => ({ ...p, startDate: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
          {errors.startDate && (
            <p
              className="text-yellow-400 text-xs mt-1"
              data-ocid="bulk_booking.error_state"
            >
              {errors.startDate}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="bulk-location"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            {t.booking.location}
          </label>
          <input
            id="bulk-location"
            type="text"
            className={inputClass}
            placeholder={language === "hi" ? "पूरा पता" : "Full address"}
            value={formData.location}
            onChange={(e) =>
              setFormData((p) => ({ ...p, location: e.target.value }))
            }
            data-ocid="bulk_booking.input"
          />
          {errors.location && (
            <p
              className="text-yellow-400 text-xs mt-1"
              data-ocid="bulk_booking.error_state"
            >
              {errors.location}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="bulk-special-req"
          className="block text-sm font-medium text-gray-300 mb-1"
        >
          {t.booking.specialReq}
        </label>
        <textarea
          id="bulk-special-req"
          className={`${inputClass} resize-none`}
          rows={3}
          placeholder={
            language === "hi"
              ? "विशेष आवश्यकताएं लिखें..."
              : "Describe any special requirements..."
          }
          value={formData.specialReq}
          onChange={(e) =>
            setFormData((p) => ({ ...p, specialReq: e.target.value }))
          }
          data-ocid="bulk_booking.textarea"
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={createBooking.isPending}
        className="btn-yellow w-full flex items-center justify-center gap-2 py-4 text-base"
        data-ocid="bulk_booking.submit_button"
      >
        {createBooking.isPending && (
          <Loader2 size={18} className="animate-spin" />
        )}
        {createBooking.isPending ? t.booking.submitting : t.booking.submit}
      </button>
    </div>
  );
}
