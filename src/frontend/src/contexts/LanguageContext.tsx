import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type Language = "hi" | "en";

interface Translations {
  // Navigation
  nav: {
    home: string;
    services: string;
    business: string;
    contact: string;
    admin: string;
    bookNow: string;
    login: string;
    logout: string;
  };
  // Language Selection
  langSelect: {
    title: string;
    subtitle: string;
    continueBtn: string;
    comingSoon: string;
    comingSoonMsg: string;
    closeBtn: string;
  };
  // Path Selection
  pathSelect: {
    title: string;
    homeTitle: string;
    homeTagline: string;
    homeDesc: string;
    businessTitle: string;
    businessTagline: string;
    businessDesc: string;
    chooseBtn: string;
  };
  // Home Page
  home: {
    heroTagline: string;
    heroTitle: string;
    heroSubtitle: string;
    bookNow: string;
    learnMore: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    howWorksTitle: string;
    howWorksSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    workersTitle: string;
    workersSubtitle: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    bookWorker: string;
    available: string;
    rating: string;
  };
  // Business Page
  business: {
    heroTagline: string;
    heroTitle: string;
    heroSubtitle: string;
    getQuote: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    whyTitle: string;
    whySubtitle: string;
    why1Title: string;
    why1Desc: string;
    why2Title: string;
    why2Desc: string;
    why3Title: string;
    why3Desc: string;
    testimonialsTitle: string;
    testimonialsSubtitle: string;
  };
  // Booking Form
  booking: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
    selectService: string;
    selectCategory: string;
    selectType: string;
    scheduledDate: string;
    location: string;
    name: string;
    phone: string;
    next: string;
    back: string;
    submit: string;
    workersNeeded: string;
    businessName: string;
    contactPerson: string;
    specialReq: string;
    dateRange: string;
    submitting: string;
  };
  // Booking Confirmation
  confirmation: {
    title: string;
    message: string;
    bookingId: string;
    close: string;
    bookAnother: string;
  };
  // Admin
  admin: {
    title: string;
    accessDenied: string;
    accessDeniedMsg: string;
    loginToAccess: string;
    servicesTab: string;
    workersTab: string;
    bookingsTab: string;
    categoriesTab: string;
    addService: string;
    addWorker: string;
    addCategory: string;
    nameEn: string;
    nameHi: string;
    price: string;
    category: string;
    pathType: string;
    icon: string;
    role: string;
    available: string;
    rating: string;
    status: string;
    customer: string;
    phone: string;
    date: string;
    location: string;
    actions: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    confirm: string;
    pending: string;
    completed: string;
    cancelled: string;
    home: string;
    businessType: string;
  };
  // Common
  common: {
    loading: string;
    error: string;
    viewAll: string;
    starRating: string;
    reviews: string;
    contactUs: string;
    address: string;
    phone: string;
    email: string;
    followUs: string;
    copyright: string;
    builtWith: string;
    footerServices: string;
    footerCompany: string;
    footerContact: string;
    footerLegal: string;
    aboutUs: string;
    careers: string;
    blog: string;
    termsOfService: string;
    privacyPolicy: string;
    refundPolicy: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      business: "Business",
      contact: "Contact",
      admin: "Admin",
      bookNow: "Book Now",
      login: "Login",
      logout: "Logout",
    },
    langSelect: {
      title: "Shaktimaan",
      subtitle: "Please select your preferred language",
      continueBtn: "Continue",
      comingSoon: "Coming Soon",
      comingSoonMsg:
        "This language will be available soon. Please select Hindi or English for now.",
      closeBtn: "Close",
    },
    pathSelect: {
      title: "Welcome to Shaktimaan",
      homeTitle: "Home Services",
      homeTagline: "Super Solution for Every Home Problem!",
      homeDesc:
        "Book electricians, plumbers, AC repair, cleaning and more for your home.",
      businessTitle: "Grow Your Business",
      businessTagline: "The New Power of Your Business!",
      businessDesc:
        "Bulk worker orders, facility management for offices, hotels and schools.",
      chooseBtn: "Get Started",
    },
    home: {
      heroTagline: "India's #1 Home Services Platform",
      heroTitle: "Super Solution for Every Home Problem!",
      heroSubtitle:
        "Professional, verified experts at your doorstep. Book in minutes, get service in hours.",
      bookNow: "Book Now",
      learnMore: "Learn More",
      categoriesTitle: "Our Services",
      categoriesSubtitle: "Expert solutions for all your home needs",
      howWorksTitle: "How It Works",
      howWorksSubtitle: "Simple, fast and reliable",
      step1Title: "Choose Service",
      step1Desc: "Select from our wide range of home services",
      step2Title: "Book a Slot",
      step2Desc: "Pick your preferred date and time",
      step3Title: "Expert Arrives",
      step3Desc: "Verified professional arrives at your door",
      workersTitle: "Our Expert Workers",
      workersSubtitle: "Trained, verified and highly rated professionals",
      testimonialsTitle: "What Our Customers Say",
      testimonialsSubtitle: "Thousands of satisfied customers across India",
      bookWorker: "Book",
      available: "Available",
      rating: "Rating",
    },
    business: {
      heroTagline: "Enterprise Services Platform",
      heroTitle: "The New Power of Your Business!",
      heroSubtitle:
        "Premium facility management and bulk worker deployment for offices, hotels, schools and enterprises.",
      getQuote: "Get a Quote",
      categoriesTitle: "Business Services",
      categoriesSubtitle: "Comprehensive solutions for enterprises",
      whyTitle: "Why Choose Shaktimaan?",
      whySubtitle: "India's most trusted business services platform",
      why1Title: "Verified Professionals",
      why1Desc:
        "All our workers are background-checked, trained and certified for enterprise work.",
      why2Title: "Bulk Deployment",
      why2Desc:
        "Scale from 5 to 500 workers instantly. Flexible contracts for any duration.",
      why3Title: "24/7 Support",
      why3Desc:
        "Dedicated account managers and round-the-clock support for all enterprise clients.",
      testimonialsTitle: "Business Success Stories",
      testimonialsSubtitle: "Trusted by leading enterprises across India",
    },
    booking: {
      title: "Book a Service",
      step1: "Select Service",
      step2: "Schedule",
      step3: "Your Details",
      selectService: "Select Service",
      selectCategory: "Select Category",
      selectType: "Select Service Type",
      scheduledDate: "Date & Time",
      location: "Address",
      name: "Your Name",
      phone: "Phone Number",
      next: "Next",
      back: "Back",
      submit: "Book Now",
      workersNeeded: "Number of Workers",
      businessName: "Business Name",
      contactPerson: "Contact Person",
      specialReq: "Special Requirements",
      dateRange: "Start Date",
      submitting: "Booking...",
    },
    confirmation: {
      title: "Booking Confirmed!",
      message: "Booking confirmed! We will contact you shortly.",
      bookingId: "Booking ID",
      close: "Close",
      bookAnother: "Book Another",
    },
    admin: {
      title: "Admin Panel",
      accessDenied: "Access Denied",
      accessDeniedMsg: "You do not have admin privileges to access this panel.",
      loginToAccess: "Login to Access Admin",
      servicesTab: "Services",
      workersTab: "Workers",
      bookingsTab: "Bookings",
      categoriesTab: "Categories",
      addService: "Add Service",
      addWorker: "Add Worker",
      addCategory: "Add Category",
      nameEn: "Name (English)",
      nameHi: "Name (Hindi)",
      price: "Price",
      category: "Category",
      pathType: "Path Type",
      icon: "Icon",
      role: "Role",
      available: "Available",
      rating: "Rating",
      status: "Status",
      customer: "Customer",
      phone: "Phone",
      date: "Date",
      location: "Location",
      actions: "Actions",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      confirm: "Confirm",
      pending: "Pending",
      completed: "Completed",
      cancelled: "Cancelled",
      home: "Home",
      businessType: "Business",
    },
    common: {
      loading: "Loading...",
      error: "Something went wrong. Please try again.",
      viewAll: "View All",
      starRating: "stars",
      reviews: "reviews",
      contactUs: "Contact Us",
      address: "123 Shaktimaan Nagar, New Delhi, India",
      phone: "+91 98765 43210",
      email: "support@shaktimaan.in",
      followUs: "Follow Us",
      copyright: "All rights reserved.",
      builtWith: "Built with love using caffeine.ai",
      footerServices: "Services",
      footerCompany: "Company",
      footerContact: "Contact",
      footerLegal: "Legal",
      aboutUs: "About Us",
      careers: "Careers",
      blog: "Blog",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      refundPolicy: "Refund Policy",
    },
  },
  hi: {
    nav: {
      home: "होम",
      services: "सेवाएं",
      business: "बिजनेस",
      contact: "संपर्क",
      admin: "एडमिन",
      bookNow: "अभी बुक करें",
      login: "लॉगिन",
      logout: "लॉगआउट",
    },
    langSelect: {
      title: "शक्तिमान",
      subtitle: "कृपया अपनी पसंदीदा भाषा चुनें",
      continueBtn: "जारी रखें",
      comingSoon: "जल्द आ रहा है",
      comingSoonMsg: "यह भाषा जल्द उपलब्ध होगी। अभी हिंदी या English चुनें।",
      closeBtn: "बंद करें",
    },
    pathSelect: {
      title: "शक्तिमान में आपका स्वागत है",
      homeTitle: "होम सर्विसेज",
      homeTagline: "घर की हर समस्या का सुपर समाधान!",
      homeDesc:
        "घर के लिए बिजली मिस्त्री, प्लम्बर, एसी मरम्मत, सफाई और बहुत कुछ बुक करें।",
      businessTitle: "बिजनेस बढ़ाएं",
      businessTagline: "आपके बिजनेस की नई शक्ति!",
      businessDesc: "ऑफिस, होटल और स्कूलों के लिए बल्क वर्कर ऑर्डर और फैसिलिटी मैनेजमेंट।",
      chooseBtn: "शुरू करें",
    },
    home: {
      heroTagline: "भारत का नंबर 1 होम सर्विस प्लेटफॉर्म",
      heroTitle: "घर की हर समस्या का सुपर समाधान!",
      heroSubtitle:
        "प्रोफेशनल, वेरिफाइड एक्सपर्ट आपके दरवाजे पर। मिनटों में बुक करें, घंटों में सेवा पाएं।",
      bookNow: "अभी बुक करें",
      learnMore: "और जानें",
      categoriesTitle: "हमारी सेवाएं",
      categoriesSubtitle: "आपके घर की सभी जरूरतों के लिए विशेषज्ञ समाधान",
      howWorksTitle: "यह कैसे काम करता है",
      howWorksSubtitle: "सरल, तेज और विश्वसनीय",
      step1Title: "सेवा चुनें",
      step1Desc: "हमारी विस्तृत सेवाओं में से चुनें",
      step2Title: "समय बुक करें",
      step2Desc: "अपनी पसंदीदा तारीख और समय चुनें",
      step3Title: "विशेषज्ञ आए",
      step3Desc: "वेरिफाइड प्रोफेशनल आपके दरवाजे पर आएगा",
      workersTitle: "हमारे विशेषज्ञ कर्मचारी",
      workersSubtitle: "प्रशिक्षित, वेरिफाइड और उच्च रेटेड प्रोफेशनल",
      testimonialsTitle: "ग्राहक क्या कहते हैं",
      testimonialsSubtitle: "भारत भर में हजारों संतुष्ट ग्राहक",
      bookWorker: "बुक करें",
      available: "उपलब्ध",
      rating: "रेटिंग",
    },
    business: {
      heroTagline: "एंटरप्राइज सर्विसेज प्लेटफॉर्म",
      heroTitle: "आपके बिजनेस की नई शक्ति!",
      heroSubtitle:
        "ऑफिस, होटल, स्कूलों और एंटरप्राइज के लिए प्रीमियम फैसिलिटी मैनेजमेंट और बल्क वर्कर डिप्लॉयमेंट।",
      getQuote: "कोटेशन लें",
      categoriesTitle: "बिजनेस सेवाएं",
      categoriesSubtitle: "एंटरप्राइज के लिए व्यापक समाधान",
      whyTitle: "शक्तिमान क्यों चुनें?",
      whySubtitle: "भारत का सबसे भरोसेमंद बिजनेस सर्विस प्लेटफॉर्म",
      why1Title: "वेरिफाइड प्रोफेशनल",
      why1Desc:
        "हमारे सभी कर्मचारी बैकग्राउंड चेक, प्रशिक्षित और एंटरप्राइज काम के लिए प्रमाणित हैं।",
      why2Title: "बल्क डिप्लॉयमेंट",
      why2Desc: "5 से 500 कर्मचारी तुरंत उपलब्ध। किसी भी अवधि के लिए लचीले अनुबंध।",
      why3Title: "24/7 सहायता",
      why3Desc:
        "सभी एंटरप्राइज क्लाइंट के लिए डेडिकेटेड अकाउंट मैनेजर और राउंड-द-क्लॉक सपोर्ट।",
      testimonialsTitle: "बिजनेस सफलता की कहानियां",
      testimonialsSubtitle: "भारत भर में अग्रणी उद्यमों द्वारा विश्वसनीय",
    },
    booking: {
      title: "सेवा बुक करें",
      step1: "सेवा चुनें",
      step2: "समय",
      step3: "आपकी जानकारी",
      selectService: "सेवा चुनें",
      selectCategory: "श्रेणी चुनें",
      selectType: "सेवा प्रकार चुनें",
      scheduledDate: "तारीख और समय",
      location: "पता",
      name: "आपका नाम",
      phone: "फोन नंबर",
      next: "आगे",
      back: "पीछे",
      submit: "बुक करें",
      workersNeeded: "कर्मचारियों की संख्या",
      businessName: "बिजनेस का नाम",
      contactPerson: "संपर्क व्यक्ति",
      specialReq: "विशेष आवश्यकताएं",
      dateRange: "शुरू तारीख",
      submitting: "बुकिंग हो रही है...",
    },
    confirmation: {
      title: "बुकिंग कन्फर्म!",
      message: "बुकिंग सफलतापूर्वक हुई! हम जल्द ही आपसे संपर्क करेंगे।",
      bookingId: "बुकिंग आईडी",
      close: "बंद करें",
      bookAnother: "और बुक करें",
    },
    admin: {
      title: "एडमिन पैनल",
      accessDenied: "एक्सेस नहीं",
      accessDeniedMsg: "आपके पास इस पैनल तक एडमिन अधिकार नहीं हैं।",
      loginToAccess: "एडमिन एक्सेस के लिए लॉगिन करें",
      servicesTab: "सेवाएं",
      workersTab: "कर्मचारी",
      bookingsTab: "बुकिंग",
      categoriesTab: "श्रेणियां",
      addService: "सेवा जोड़ें",
      addWorker: "कर्मचारी जोड़ें",
      addCategory: "श्रेणी जोड़ें",
      nameEn: "नाम (अंग्रेजी)",
      nameHi: "नाम (हिंदी)",
      price: "कीमत",
      category: "श्रेणी",
      pathType: "पथ प्रकार",
      icon: "आइकन",
      role: "भूमिका",
      available: "उपलब्ध",
      rating: "रेटिंग",
      status: "स्थिति",
      customer: "ग्राहक",
      phone: "फोन",
      date: "तारीख",
      location: "स्थान",
      actions: "कार्रवाई",
      save: "सहेजें",
      cancel: "रद्द करें",
      delete: "हटाएं",
      edit: "संपादित करें",
      confirm: "कन्फर्म",
      pending: "लंबित",
      completed: "पूर्ण",
      cancelled: "रद्द",
      home: "होम",
      businessType: "बिजनेस",
    },
    common: {
      loading: "लोड हो रहा है...",
      error: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
      viewAll: "सभी देखें",
      starRating: "स्टार",
      reviews: "समीक्षाएं",
      contactUs: "संपर्क करें",
      address: "123 शक्तिमान नगर, नई दिल्ली, भारत",
      phone: "+91 98765 43210",
      email: "support@shaktimaan.in",
      followUs: "हमें फॉलो करें",
      copyright: "सर्वाधिकार सुरक्षित।",
      builtWith: "caffeine.ai के साथ बनाया गया",
      footerServices: "सेवाएं",
      footerCompany: "कंपनी",
      footerContact: "संपर्क",
      footerLegal: "कानूनी",
      aboutUs: "हमारे बारे में",
      careers: "करियर",
      blog: "ब्लॉग",
      termsOfService: "सेवा की शर्तें",
      privacyPolicy: "गोपनीयता नीति",
      refundPolicy: "रिफंड नीति",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("shaktimaan_language");
    return (stored as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("shaktimaan_language", lang);
  };

  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
