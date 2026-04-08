import { ArrowLeft, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import Footer from "../components/Footer";
import { useLanguage } from "../contexts/LanguageContext";

interface WorkerPageProps {
  onPathChange: () => void;
}

const SKILLS = [
  { en: "Electrician", hi: "इलेक्ट्रीशियन" },
  { en: "Plumber", hi: "प्लम्बर" },
  { en: "Carpenter", hi: "कारपेंटर" },
  { en: "AC Repair", hi: "AC रिपेयर" },
  { en: "Cleaning", hi: "क्लीनिंग" },
  { en: "Painting", hi: "पेंटिंग" },
  { en: "Welding", hi: "वेल्डिंग" },
  { en: "Security Guard", hi: "सुरक्षा गार्ड" },
  { en: "Cook", hi: "कुक" },
  { en: "Driver", hi: "ड्राइवर" },
  { en: "Other", hi: "अन्य" },
];

const EXPERIENCE = [
  { en: "0-1 Year", hi: "0-1 साल" },
  { en: "1-3 Years", hi: "1-3 साल" },
  { en: "3-5 Years", hi: "3-5 साल" },
  { en: "5+ Years", hi: "5+ साल" },
];

export default function WorkerPage({ onPathChange }: WorkerPageProps) {
  const { language } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    skill: "",
    experience: "",
    city: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [aadharFile, setAadharFile] = useState<string>("");
  const [photoFile, setPhotoFile] = useState<string>("");
  const aadharRef = useRef<HTMLInputElement>(null);
  const photoRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.phone ||
      !form.skill ||
      !form.experience ||
      !form.city
    )
      return;
    const msg = encodeURIComponent(
      `🔧 Shaktimaan Worker Registration\nName: ${form.name}\nMobile: +91${form.phone}\nSkill: ${form.skill}\nExperience: ${form.experience}\nCity: ${form.city}`,
    );
    window.open(`https://wa.me/917877376457?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const isHi = language === "hi";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.09 0 0)" }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b border-white/10"
        style={{ backgroundColor: "oklch(0.07 0 0)" }}
      >
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <button
            type="button"
            onClick={onPathChange}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            data-ocid="worker.link"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">
              {isHi ? "वापस जाएं" : "Back"}
            </span>
          </button>
          <div className="flex-1 flex justify-center">
            {/* Circular logo */}
            <div
              className="w-12 h-12 rounded-full overflow-hidden border-2"
              style={{
                borderColor: "oklch(0.855 0.19 88)",
                boxShadow: "0 0 12px oklch(0.855 0.19 88 / 0.35)",
              }}
            >
              <img
                src="/assets/1775468488250-019d628e-77a6-71e5-bd10-e96591f71945.png"
                className="w-full h-full object-cover"
                alt="Shaktimaan"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 px-4">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Title */}
            <div className="text-center mb-8">
              <div
                className="inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-3"
                style={{
                  backgroundColor: "oklch(0.855 0.19 88 / 0.15)",
                  color: "oklch(0.855 0.19 88)",
                }}
              >
                {isHi ? "वर्कर पोर्टल" : "Worker Portal"}
              </div>
              <h1 className="font-display font-extrabold text-3xl md:text-4xl text-white leading-tight">
                {isHi
                  ? "शक्तिमान वर्कर पार्टनर रजिस्ट्रेशन"
                  : "Shaktimaan Worker Partner Registration"}
              </h1>
              <p className="text-gray-400 mt-3 text-sm">
                {isHi
                  ? "जुड़ें और ₹500–₹1500/दिन कमाएं"
                  : "Join and earn ₹500–₹1500/day"}
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl p-8 text-center border border-white/10"
                style={{ backgroundColor: "oklch(0.12 0 0)" }}
                data-ocid="worker.success_state"
              >
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="font-bold text-2xl text-white mb-3">
                  {isHi ? "रजिस्ट्रेशन हो गया!" : "Registration Successful!"}
                </h2>
                <p className="text-gray-400 mb-6">
                  {isHi
                    ? "Shaktimaan की टीम जल्द संपर्क करेगी।"
                    : "Shaktimaan team will contact you soon."}
                </p>
                <div
                  className="rounded-2xl p-4 mb-6"
                  style={{ backgroundColor: "oklch(0.855 0.19 88 / 0.1)" }}
                >
                  <p
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.855 0.19 88)" }}
                  >
                    📞 +91 7877376457
                  </p>
                  <p
                    className="text-sm font-medium mt-1"
                    style={{ color: "oklch(0.855 0.19 88)" }}
                  >
                    ✉️ shaktiman.workforce@gmail.com
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      phone: "",
                      skill: "",
                      experience: "",
                      city: "",
                    });
                  }}
                  className="btn-yellow px-8 py-3"
                  data-ocid="worker.primary_button"
                >
                  {isHi ? "नया रजिस्ट्रेशन" : "New Registration"}
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl p-8 border border-white/10"
                style={{ backgroundColor: "oklch(0.12 0 0)" }}
                data-ocid="worker.panel"
              >
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="worker-name"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      {isHi ? "पूरा नाम *" : "Full Name *"}
                    </label>
                    <input
                      id="worker-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder={isHi ? "आपका पूरा नाम" : "Your full name"}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all border"
                      style={{
                        backgroundColor: "oklch(0.18 0 0)",
                        borderColor: "oklch(0.3 0 0)",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "oklch(0.855 0.19 88)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "oklch(0.3 0 0)";
                      }}
                      data-ocid="worker.input"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="worker-phone"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      {isHi ? "मोबाइल नंबर *" : "Mobile Number *"}
                    </label>
                    <div className="flex gap-2">
                      <div
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-white border"
                        style={{
                          backgroundColor: "oklch(0.18 0 0)",
                          borderColor: "oklch(0.3 0 0)",
                        }}
                      >
                        +91
                      </div>
                      <input
                        id="worker-phone"
                        type="tel"
                        required
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            phone: e.target.value.replace(/\D/g, ""),
                          }))
                        }
                        placeholder="10-digit number"
                        className="flex-1 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all border"
                        style={{
                          backgroundColor: "oklch(0.18 0 0)",
                          borderColor: "oklch(0.3 0 0)",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "oklch(0.855 0.19 88)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "oklch(0.3 0 0)";
                        }}
                        data-ocid="worker.input"
                      />
                    </div>
                  </div>

                  {/* Skill */}
                  <div>
                    <label
                      htmlFor="worker-skill"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      {isHi ? "प्राइमरी स्किल / हुनर *" : "Primary Skill *"}
                    </label>
                    <select
                      id="worker-skill"
                      required
                      value={form.skill}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, skill: e.target.value }))
                      }
                      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all border cursor-pointer"
                      style={{
                        backgroundColor: "oklch(0.18 0 0)",
                        borderColor: "oklch(0.3 0 0)",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "oklch(0.855 0.19 88)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "oklch(0.3 0 0)";
                      }}
                      data-ocid="worker.select"
                    >
                      <option value="">
                        {isHi ? "स्किल चुनें" : "Select skill"}
                      </option>
                      {SKILLS.map((s) => (
                        <option key={s.en} value={s.en}>
                          {isHi ? s.hi : s.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Experience */}
                  <div>
                    <label
                      htmlFor="worker-experience"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      {isHi ? "अनुभव *" : "Experience *"}
                    </label>
                    <select
                      id="worker-experience"
                      required
                      value={form.experience}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, experience: e.target.value }))
                      }
                      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all border cursor-pointer"
                      style={{
                        backgroundColor: "oklch(0.18 0 0)",
                        borderColor: "oklch(0.3 0 0)",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "oklch(0.855 0.19 88)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "oklch(0.3 0 0)";
                      }}
                      data-ocid="worker.select"
                    >
                      <option value="">
                        {isHi ? "अनुभव चुनें" : "Select experience"}
                      </option>
                      {EXPERIENCE.map((exp) => (
                        <option key={exp.en} value={exp.en}>
                          {isHi ? exp.hi : exp.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label
                      htmlFor="worker-city"
                      className="block text-sm font-semibold text-gray-300 mb-2"
                    >
                      {isHi ? "शहर / City *" : "City *"}
                    </label>
                    <input
                      id="worker-city"
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, city: e.target.value }))
                      }
                      placeholder={isHi ? "आपका शहर" : "Your city"}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all border"
                      style={{
                        backgroundColor: "oklch(0.18 0 0)",
                        borderColor: "oklch(0.3 0 0)",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "oklch(0.855 0.19 88)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "oklch(0.3 0 0)";
                      }}
                      data-ocid="worker.input"
                    />
                  </div>

                  {/* File uploads */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="worker-aadhar"
                        className="block text-sm font-semibold text-gray-300 mb-2"
                      >
                        {isHi ? "आधार / KYC" : "Aadhaar / KYC"}
                      </label>
                      <input
                        id="worker-aadhar"
                        ref={aadharRef}
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={(e) =>
                          setAadharFile(e.target.files?.[0]?.name || "")
                        }
                      />
                      <button
                        type="button"
                        onClick={() => aadharRef.current?.click()}
                        className="w-full rounded-xl px-3 py-3 text-sm flex items-center justify-center gap-2 border transition-colors"
                        style={{
                          backgroundColor: "oklch(0.18 0 0)",
                          borderColor: aadharFile
                            ? "oklch(0.855 0.19 88)"
                            : "oklch(0.3 0 0)",
                          color: aadharFile
                            ? "oklch(0.855 0.19 88)"
                            : "oklch(0.6 0 0)",
                        }}
                        data-ocid="worker.upload_button"
                      >
                        <Upload size={14} />
                        <span className="truncate">
                          {aadharFile || (isHi ? "अपलोड" : "Upload")}
                        </span>
                      </button>
                    </div>
                    <div>
                      <label
                        htmlFor="worker-photo"
                        className="block text-sm font-semibold text-gray-300 mb-2"
                      >
                        {isHi ? "प्रोफाइल फोटो" : "Profile Photo"}
                      </label>
                      <input
                        id="worker-photo"
                        ref={photoRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          setPhotoFile(e.target.files?.[0]?.name || "")
                        }
                      />
                      <button
                        type="button"
                        onClick={() => photoRef.current?.click()}
                        className="w-full rounded-xl px-3 py-3 text-sm flex items-center justify-center gap-2 border transition-colors"
                        style={{
                          backgroundColor: "oklch(0.18 0 0)",
                          borderColor: photoFile
                            ? "oklch(0.855 0.19 88)"
                            : "oklch(0.3 0 0)",
                          color: photoFile
                            ? "oklch(0.855 0.19 88)"
                            : "oklch(0.6 0 0)",
                        }}
                        data-ocid="worker.upload_button"
                      >
                        <Upload size={14} />
                        <span className="truncate">
                          {photoFile || (isHi ? "अपलोड" : "Upload")}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-yellow w-full py-4 text-base font-bold mt-2"
                    data-ocid="worker.submit_button"
                  >
                    {isHi
                      ? "रजिस्टर करें — शक्तिमान से जुड़ें"
                      : "Register — Join Shaktimaan"}
                  </button>
                </div>
              </form>
            )}

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "💰", hi: "₹500–₹1500/दिन", en: "₹500–₹1500/day" },
                { icon: "📱", hi: "मोबाइल से काम", en: "Work via Mobile" },
                { icon: "🛡️", hi: "इंश्योरेंस", en: "Insurance" },
                { icon: "⭐", hi: "50K+ वर्कर", en: "50K+ Workers" },
              ].map((b) => (
                <div
                  key={b.en}
                  className="rounded-xl p-4 flex items-center gap-3 border border-white/5"
                  style={{ backgroundColor: "oklch(0.12 0 0)" }}
                >
                  <span className="text-xl">{b.icon}</span>
                  <span className="text-sm font-medium text-white">
                    {isHi ? b.hi : b.en}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
