import type { Testimonial, Worker } from "../backend.d";

export const STATIC_WORKERS: Worker[] = [
  {
    id: 1n,
    nameEn: "Suresh Kumar",
    nameHi: "सुरेश कुमार",
    role: "AC Specialist",
    available: true,
    rating: 4.9,
  },
  {
    id: 2n,
    nameEn: "Ramesh Gupta",
    nameHi: "रमेश गुप्ता",
    role: "Plumber",
    available: true,
    rating: 4.8,
  },
  {
    id: 3n,
    nameEn: "Amit Sharma",
    nameHi: "अमित शर्मा",
    role: "Electrician",
    available: true,
    rating: 4.7,
  },
  {
    id: 4n,
    nameEn: "Priya Singh",
    nameHi: "प्रिया सिंह",
    role: "Cleaning Expert",
    available: true,
    rating: 4.9,
  },
];

export const STATIC_TESTIMONIALS_HOME: Testimonial[] = [
  {
    id: 1n,
    authorName: "Rahul Verma",
    reviewText:
      "Amazing service! The electrician arrived on time and fixed everything perfectly. Highly recommend Shaktimaan!",
    rating: 5n,
    pathType: "home",
  },
  {
    id: 2n,
    authorName: "Neha Patel",
    reviewText:
      "Very professional team. AC repair was done in under 2 hours. The technician was polite and efficient.",
    rating: 5n,
    pathType: "home",
  },
  {
    id: 3n,
    authorName: "Sunil Mehta",
    reviewText:
      "Best plumbing service in Delhi! They arrived within the hour and fixed the leak with no mess.",
    rating: 4n,
    pathType: "home",
  },
];

export const STATIC_TESTIMONIALS_BUSINESS: Testimonial[] = [
  {
    id: 4n,
    authorName: "Vijay Hotels Group",
    reviewText:
      "Shaktimaan transformed our facility management. Excellent bulk services! Our 5-star properties have never looked better.",
    rating: 5n,
    pathType: "business",
  },
  {
    id: 5n,
    authorName: "Apex Technologies Ltd.",
    reviewText:
      "Reliable, professional and cost-effective. We use Shaktimaan for all our 3 office campuses in Noida.",
    rating: 5n,
    pathType: "business",
  },
  {
    id: 6n,
    authorName: "Delhi Public School",
    reviewText:
      "Trusted partners for campus maintenance. Their team handles everything from electrical to pest control seamlessly.",
    rating: 5n,
    pathType: "business",
  },
];

export const HOME_CATEGORIES = [
  {
    id: 1n,
    nameEn: "Electrician",
    nameHi: "बिजली मिस्त्री",
    pathType: "home",
    icon: "⚡",
  },
  { id: 2n, nameEn: "Plumber", nameHi: "प्लम्बर", pathType: "home", icon: "🔧" },
  { id: 3n, nameEn: "Carpenter", nameHi: "बढ़ई", pathType: "home", icon: "🪚" },
  {
    id: 4n,
    nameEn: "AC Repair",
    nameHi: "एसी मरम्मत",
    pathType: "home",
    icon: "❄️",
  },
  { id: 5n, nameEn: "Cleaning", nameHi: "सफाई", pathType: "home", icon: "🧹" },
  { id: 6n, nameEn: "Painting", nameHi: "पेंटिंग", pathType: "home", icon: "🎨" },
  {
    id: 7n,
    nameEn: "Pest Control",
    nameHi: "कीट नियंत्रण",
    pathType: "home",
    icon: "🛡️",
  },
  { id: 8n, nameEn: "CCTV", nameHi: "CCTV", pathType: "home", icon: "📷" },
  {
    id: 9n,
    nameEn: "Milk Delivery",
    nameHi: "दूध डिलीवरी",
    pathType: "home",
    icon: "🥛",
  },
  {
    id: 10n,
    nameEn: "Grocery Delivery",
    nameHi: "घरेलू सामान",
    pathType: "home",
    icon: "🛒",
  },
];

export const BUSINESS_CATEGORIES = [
  {
    id: 11n,
    nameEn: "Office Cleaning",
    nameHi: "ऑफिस सफाई",
    pathType: "business",
    icon: "🏢",
  },
  {
    id: 12n,
    nameEn: "Electrical Maintenance",
    nameHi: "विद्युत रखरखाव",
    pathType: "business",
    icon: "⚡",
  },
  {
    id: 13n,
    nameEn: "Plumbing Services",
    nameHi: "प्लम्बिंग सेवाएं",
    pathType: "business",
    icon: "🔧",
  },
  {
    id: 14n,
    nameEn: "Security",
    nameHi: "सुरक्षा",
    pathType: "business",
    icon: "🔒",
  },
  {
    id: 15n,
    nameEn: "IT Setup",
    nameHi: "आईटी सेटअप",
    pathType: "business",
    icon: "💻",
  },
  {
    id: 16n,
    nameEn: "Facility Management",
    nameHi: "फैसिलिटी मैनेजमेंट",
    pathType: "business",
    icon: "🏗️",
  },
];

export const WORKER_IMAGES: Record<string, string> = {
  "Suresh Kumar": "/assets/generated/worker-suresh.dim_120x120.jpg",
  "Ramesh Gupta": "/assets/generated/worker-ramesh.dim_120x120.jpg",
  "Amit Sharma": "/assets/generated/worker-amit.dim_120x120.jpg",
  "Priya Singh": "/assets/generated/worker-priya.dim_120x120.jpg",
};

export const INDIAN_LANGUAGES = [
  { code: "hi", name: "हिन्दी", englishName: "Hindi", functional: true },
  { code: "en", name: "English", englishName: "English", functional: true },
  { code: "bn", name: "বাংলা", englishName: "Bengali", functional: false },
  { code: "te", name: "తెలుగు", englishName: "Telugu", functional: false },
  { code: "mr", name: "मराठी", englishName: "Marathi", functional: false },
  { code: "ta", name: "தமிழ்", englishName: "Tamil", functional: false },
  { code: "gu", name: "ગુજરાતી", englishName: "Gujarati", functional: false },
  { code: "pa", name: "ਪੰਜਾਬੀ", englishName: "Punjabi", functional: false },
  { code: "kn", name: "ಕನ್ನಡ", englishName: "Kannada", functional: false },
  { code: "or", name: "ଓଡ଼ିଆ", englishName: "Odia", functional: false },
  { code: "ml", name: "മലയാളം", englishName: "Malayalam", functional: false },
  { code: "as", name: "অসমীয়া", englishName: "Assamese", functional: false },
  { code: "mai", name: "मैथिली", englishName: "Maithili", functional: false },
  { code: "sa", name: "संस्कृत", englishName: "Sanskrit", functional: false },
  { code: "ne", name: "नेपाली", englishName: "Nepali", functional: false },
  { code: "sd", name: "सिंधी", englishName: "Sindhi", functional: false },
  { code: "doi", name: "डोगरी", englishName: "Dogri", functional: false },
  { code: "brx", name: "बोडो", englishName: "Bodo", functional: false },
  { code: "sat", name: "संथाली", englishName: "Santali", functional: false },
  { code: "kok", name: "कोंकणी", englishName: "Konkani", functional: false },
  { code: "ks", name: "कश्मीरी", englishName: "Kashmiri", functional: false },
  { code: "mni", name: "মণিপুরী", englishName: "Manipuri", functional: false },
  { code: "sat2", name: "साहित्य", englishName: "Santhali", functional: false },
  { code: "ur", name: "اردو", englishName: "Urdu", functional: false },
  { code: "garo", name: "गारो", englishName: "Garo", functional: false },
];
