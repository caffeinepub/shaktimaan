import { CheckCircle2, Loader2, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const SKILLS_LIST = [
  { value: "electrician", labelEn: "Electrician", labelHi: "इलेक्ट्रीशियन" },
  { value: "plumber", labelEn: "Plumber", labelHi: "प्लम्बर" },
  { value: "carpenter", labelEn: "Carpenter", labelHi: "कारपेंटर" },
  { value: "ac_repair", labelEn: "AC Repair", labelHi: "एसी रिपेयर" },
  { value: "cleaning", labelEn: "Cleaning", labelHi: "क्लीनिंग" },
  { value: "painting", labelEn: "Painting", labelHi: "पेंटिंग" },
  { value: "pest_control", labelEn: "Pest Control", labelHi: "पेस्ट कंट्रोल" },
  { value: "cctv", labelEn: "CCTV", labelHi: "सीसीटीवी" },
  { value: "security", labelEn: "Security Guard", labelHi: "सिक्योरिटी गार्ड" },
  { value: "driver", labelEn: "Driver", labelHi: "ड्राइवर" },
];

const EXPERIENCE_OPTIONS = [
  { value: "0-1", labelEn: "0–1 year", labelHi: "0-1 साल" },
  { value: "1-3", labelEn: "1–3 years", labelHi: "1-3 साल" },
  { value: "3-5", labelEn: "3–5 years", labelHi: "3-5 साल" },
  { value: "5+", labelEn: "5+ years", labelHi: "5+ साल" },
];

const ID_PROOF_OPTIONS = [
  { value: "aadhar", labelEn: "Aadhar Card", labelHi: "आधार कार्ड" },
  { value: "pan", labelEn: "PAN Card", labelHi: "पैन कार्ड" },
  { value: "voter", labelEn: "Voter ID", labelHi: "वोटर आईडी" },
  { value: "driving", labelEn: "Driving License", labelHi: "ड्राइविंग लाइसेंस" },
];

export default function WorkerRegistrationForm() {
  const { language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    primarySkill: "",
    additionalSkills: [] as string[],
    experience: "",
    idProofType: "",
    photo: null as File | null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const hi = language === "hi";

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((p) => ({
        ...p,
        photo: hi ? "फोटो 5MB से कम होनी चाहिए" : "Photo must be under 5MB",
      }));
      return;
    }
    setFormData((p) => ({ ...p, photo: file }));
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
    setErrors((p) => ({ ...p, photo: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim())
      newErrors.fullName = hi ? "नाम दर्ज करें" : "Name is required";
    if (!formData.phone.trim() || !/^[6-9]\d{9}$/.test(formData.phone))
      newErrors.phone = hi
        ? "सही 10 अंकों का फोन नंबर दर्ज करें"
        : "Enter a valid 10-digit phone number";
    if (!formData.city.trim())
      newErrors.city = hi ? "शहर दर्ज करें" : "City is required";
    if (!formData.primarySkill)
      newErrors.primarySkill = hi ? "मुख्य काम चुनें" : "Select your primary skill";
    if (!formData.experience)
      newErrors.experience = hi ? "अनुभव चुनें" : "Select your experience";
    if (!formData.idProofType)
      newErrors.idProofType = hi ? "पहचान पत्र चुनें" : "Select ID proof type";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const toggleAdditionalSkill = (skill: string) => {
    if (skill === formData.primarySkill) return;
    setFormData((prev) => ({
      ...prev,
      additionalSkills: prev.additionalSkills.includes(skill)
        ? prev.additionalSkills.filter((s) => s !== skill)
        : [...prev.additionalSkills, skill],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        className="text-center py-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        data-ocid="worker_reg.success_state"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ backgroundColor: "oklch(0.09 0 0)" }}
        >
          <CheckCircle2 size={40} style={{ color: "oklch(0.855 0.19 88)" }} />
        </motion.div>
        <h4 className="font-bold text-2xl text-gray-900 mb-3">
          {hi ? "रजिस्ट्रेशन सफल!" : "Registration Successful!"}
        </h4>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {hi
            ? "आपकी रजिस्ट्रेशन हो गई! हम 24 घंटे में आपसे संपर्क करेंगे।"
            : "Registration successful! We'll contact you within 24 hours."}
        </p>
        {/* Contact Info */}
        <div
          className="rounded-2xl p-4 text-sm space-y-2"
          style={{
            backgroundColor: "oklch(0.97 0 0)",
            border: "1px solid oklch(0.88 0 0)",
          }}
        >
          <p className="font-semibold text-gray-700 mb-3">
            {hi ? "हमसे संपर्क करें:" : "Contact us:"}
          </p>
          <div className="flex items-center gap-2 justify-center">
            <span className="text-lg">📱</span>
            <a
              href="https://wa.me/917877376457"
              className="font-semibold hover:underline"
              style={{ color: "oklch(0.09 0 0)" }}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: +91 7877376457
            </a>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <span className="text-lg">✉️</span>
            <a
              href="mailto:shaktiman.workforce@gmail.com"
              className="font-semibold hover:underline"
              style={{ color: "oklch(0.09 0 0)" }}
            >
              shaktiman.workforce@gmail.com
            </a>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      data-ocid="worker_reg.panel"
    >
      {/* Profile Photo Upload */}
      <div>
        <label
          htmlFor="wr-photo"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          {hi ? "प्रोफाइल फोटो" : "Profile Photo"}
          <span className="text-gray-400 font-normal ml-1">
            ({hi ? "वैकल्पिक" : "Optional"})
          </span>
        </label>
        <div className="flex items-center gap-4">
          {/* Photo preview */}
          <div
            className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 border-2"
            style={{
              borderColor: photoPreview
                ? "oklch(0.855 0.19 88)"
                : "oklch(0.88 0 0)",
              backgroundColor: "oklch(0.95 0 0)",
            }}
          >
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl text-gray-400">👤</span>
            )}
          </div>
          <div className="flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
              id="wr-photo"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 hover:border-yellow-400"
              style={{
                borderColor: "oklch(0.88 0 0)",
                color: "oklch(0.35 0 0)",
                backgroundColor: "white",
              }}
            >
              <Upload size={15} />
              {hi ? "फोटो अपलोड करें" : "Upload Photo"}
            </button>
            {photoPreview && (
              <button
                type="button"
                onClick={() => {
                  setPhotoPreview(null);
                  setFormData((p) => ({ ...p, photo: null }));
                }}
                className="flex items-center gap-1 text-xs text-red-400 mt-1 hover:text-red-600"
              >
                <X size={12} /> {hi ? "हटाएं" : "Remove"}
              </button>
            )}
            {errors.photo && (
              <p className="text-red-500 text-xs mt-1">{errors.photo}</p>
            )}
          </div>
        </div>
      </div>

      {/* Full Name + Phone in 2 cols on larger screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="wr-fullname"
            className="block text-sm font-semibold text-gray-700 mb-1.5"
          >
            {hi ? "पूरा नाम *" : "Full Name *"}
          </label>
          <input
            id="wr-fullname"
            type="text"
            className="input-brand"
            placeholder={hi ? "अपना नाम लिखें" : "Enter your name"}
            value={formData.fullName}
            onChange={(e) =>
              setFormData((p) => ({ ...p, fullName: e.target.value }))
            }
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="wr-phone"
            className="block text-sm font-semibold text-gray-700 mb-1.5"
          >
            {hi ? "मोबाइल नंबर *" : "Mobile Number *"}
          </label>
          <div className="relative">
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold"
              style={{ color: "oklch(0.44 0 0)" }}
            >
              +91
            </span>
            <input
              id="wr-phone"
              type="tel"
              className="input-brand pl-12"
              placeholder={hi ? "10 अंकों का नंबर" : "10-digit number"}
              value={formData.phone}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                }))
              }
              maxLength={10}
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* City */}
      <div>
        <label
          htmlFor="wr-city"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          {hi ? "शहर *" : "City *"}
        </label>
        <input
          id="wr-city"
          type="text"
          className="input-brand"
          placeholder={
            hi ? "जैसे: जयपुर, दिल्ली, मुंबई" : "e.g. Jaipur, Delhi, Mumbai"
          }
          value={formData.city}
          onChange={(e) => setFormData((p) => ({ ...p, city: e.target.value }))}
        />
        {errors.city && (
          <p className="text-red-500 text-xs mt-1">{errors.city}</p>
        )}
      </div>

      {/* Primary Skill - Dropdown */}
      <div>
        <label
          htmlFor="wr-primary-skill"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          {hi ? "मुख्य काम (Primary Skill) *" : "Primary Skill *"}
        </label>
        <select
          id="wr-primary-skill"
          className="select-brand"
          value={formData.primarySkill}
          onChange={(e) => {
            setFormData((p) => ({
              ...p,
              primarySkill: e.target.value,
              additionalSkills: p.additionalSkills.filter(
                (s) => s !== e.target.value,
              ),
            }));
            if (errors.primarySkill)
              setErrors((p) => ({ ...p, primarySkill: "" }));
          }}
        >
          <option value="">
            {hi ? "अपना मुख्य काम चुनें" : "Choose your primary skill"}
          </option>
          {SKILLS_LIST.map((skill) => (
            <option key={skill.value} value={skill.value}>
              {hi ? skill.labelHi : skill.labelEn}
            </option>
          ))}
        </select>
        {errors.primarySkill && (
          <p className="text-red-500 text-xs mt-1">{errors.primarySkill}</p>
        )}
      </div>

      {/* Additional Skills - Toggle Buttons */}
      {formData.primarySkill && (
        <div>
          <p className="block text-sm font-semibold text-gray-700 mb-2">
            {hi
              ? "अन्य काम भी आते हैं? (Optional)"
              : "Additional Skills? (Optional)"}
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS_LIST.filter((s) => s.value !== formData.primarySkill).map(
              (skill) => {
                const selected = formData.additionalSkills.includes(
                  skill.value,
                );
                return (
                  <button
                    key={skill.value}
                    type="button"
                    onClick={() => toggleAdditionalSkill(skill.value)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150"
                    style={{
                      backgroundColor: selected ? "oklch(0.09 0 0)" : "white",
                      borderColor: selected
                        ? "oklch(0.09 0 0)"
                        : "oklch(0.85 0 0)",
                      color: selected
                        ? "oklch(0.855 0.19 88)"
                        : "oklch(0.44 0 0)",
                    }}
                  >
                    {hi ? skill.labelHi : skill.labelEn}
                  </button>
                );
              },
            )}
          </div>
        </div>
      )}

      {/* Experience + ID Proof in 2 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="wr-experience"
            className="block text-sm font-semibold text-gray-700 mb-1.5"
          >
            {hi ? "अनुभव *" : "Experience *"}
          </label>
          <select
            id="wr-experience"
            className="select-brand"
            value={formData.experience}
            onChange={(e) =>
              setFormData((p) => ({ ...p, experience: e.target.value }))
            }
          >
            <option value="">{hi ? "चुनें" : "Select"}</option>
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {hi ? opt.labelHi : opt.labelEn}
              </option>
            ))}
          </select>
          {errors.experience && (
            <p className="text-red-500 text-xs mt-1">{errors.experience}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="wr-idproof"
            className="block text-sm font-semibold text-gray-700 mb-1.5"
          >
            {hi ? "पहचान पत्र *" : "ID Proof *"}
          </label>
          <select
            id="wr-idproof"
            className="select-brand"
            value={formData.idProofType}
            onChange={(e) =>
              setFormData((p) => ({ ...p, idProofType: e.target.value }))
            }
          >
            <option value="">{hi ? "चुनें" : "Select"}</option>
            {ID_PROOF_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {hi ? opt.labelHi : opt.labelEn}
              </option>
            ))}
          </select>
          {errors.idProofType && (
            <p className="text-red-500 text-xs mt-1">{errors.idProofType}</p>
          )}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-yellow w-full flex items-center justify-center gap-2 text-base py-4"
        data-ocid="worker_reg.submit_button"
      >
        {loading && <Loader2 size={18} className="animate-spin" />}
        {loading
          ? hi
            ? "रजिस्ट्रेशन हो रही है..."
            : "Registering..."
          : hi
            ? "🚀 शक्तिमान के साथ जुड़ें"
            : "🚀 Join Shaktimaan"}
      </button>

      <p className="text-center text-xs text-gray-400">
        {hi
          ? "रजिस्टर करने के बाद हम आपसे WhatsApp पर संपर्क करेंगे"
          : "After registration, we'll contact you on WhatsApp"}
      </p>
    </form>
  );
}
