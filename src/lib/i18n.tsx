"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "hi";

const LANG_STORAGE_KEY = "prayagifood-lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "hi" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "hi" : "en");
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const COPY = {
  en: {
    brand: "PrayagiFood Cakes",
    city: "Prayagraj",
    nav: {
      cakes: "Cakes",
      customize: "Customize",
      chef: "Chef",
      howToOrder: "How to Order",
      contact: "Contact",
      preorderNow: "Preorder Now",
    },
    hero: {
      badge: "Fresh Custom Cakes · Prayagraj",
      headlines: [
        "Har Jashn Mein Pyaar Ki Mithaas.",
        "Apno Ke Liye Taaza, Ghar Jaisa Swad.",
        "Dil Se Bake Kiye Gaye Custom Cakes.",
        "Prayagraj Ki Har Khushi Ka Sathi.",
      ],
      ctaPreorder: "Preorder Your Cake",
      ctaDesigns: "View Designs",
      whatsapp: "WhatsApp",
      stat1Label: "Celebrations Served",
      stat1Value: "25+ cakes delivered",
      stat2Label: "Pure Preparation",
      stat2Value: "100% fresh & eggless",
      stat3Label: "Advance Booking",
      stat3Value: "24hr preorder delivery",
      slideHintMobile: "Slide or tap",
      slideHintDesktop: "Move cursor or click",
      slideFooterLeft: "Handcrafted Daily in Prayagraj",
      slideFooterRight: "Couverture & Real Butter",
    },
    why: {
      eyebrow: "Why PrayagiFood Cakes",
      title: "Four promises baked into every celebration",
      subtitle:
        "Scroll through what sets our Prayagraj kitchen apart. Each layer builds on the last, just like our sponges.",
      cards: [
        {
          number: "01",
          tag: "Pure Craft",
          title: "Premium ingredients, always",
          body: "Real cultured butter, 54% Belgian couverture chocolate, and dairy fresh cream: zero compound coatings, zero artificial premixes, zero shortcuts.",
          highlights: [
            "Real Amul & cultured butter",
            "Couverture chocolate ganache",
            "100% eggless sponges baked fresh",
          ],
        },
        {
          number: "02",
          tag: "Bespoke Studio",
          title: "Custom designs, made to order",
          body: "From intimate birthday themes and crisp edible-ink photo cakes to multi-tiered wedding centerpieces, every cake is sketched and piped to your celebration.",
          highlights: [
            "Custom theme & sculpted fondant",
            "Multi-tier wedding centerpieces",
            "Personalized flavor consultations",
          ],
        },
        {
          number: "03",
          tag: "Honest Value",
          title: "Best quality, honest pricing",
          body: "Boutique-studio craftsmanship without inflated luxury markups. Transparent per-kilogram pricing so Prayagraj families get extraordinary taste at fair prices.",
          highlights: [
            "Direct kitchen-to-table pricing",
            "No hidden design surcharges",
            "50% deposit or full UPI payment",
          ],
        },
        {
          number: "04",
          tag: "Prayagraj Promise",
          title: "Reliable preorder & on-time delivery",
          body: "Every preorder is baked fresh within hours of your celebration and personally inspected before dispatch across Civil Lines, Katra, Naini, Jhunsi, and beyond.",
          highlights: [
            "24-hour advance preorder window",
            "Chilled, careful hand-delivery",
            "Chef-checked before every dispatch",
          ],
        },
      ],
    },
    chef: {
      eyebrow: "Meet the Chef",
      name: "Chef Pushkar Kumar Kesarwani",
      bio1: "With years of hands-on pastry and artisanal baking experience, Chef Pushkar leads every bake at PrayagiFood Cakes from sponge to final garnish. Every order is hand-crafted fresh on the day of delivery, never frozen, never rushed.",
      bio2: "Before any cake leaves our Prayagraj kitchen, Chef Pushkar personally checks its crumb, balance of sweetness, and finishing details. Whether you need a delicate 100% eggless celebration cake or a custom flavor consultation for a wedding, you work directly with the hands that bake it.",
      points: [
        "Hand-crafted daily, baked to order",
        "Personally inspected before delivery",
        "Custom flavor & design consultations",
        "100% eggless options always available",
      ],
      kitchenLabel: "Prayagi Food Kitchen",
      kitchenBio:
        "Beyond custom cakes, Chef Pushkar shares creative food recipes, traditional Indian sweets (from soft rasgulla to festive gujiya), street-style snacks, and practical cooking tips on his YouTube channel and Instagram. Follow for more creative food recipes and helpful food tips, and subscribe to the channel.",
      subscribeYt: "Subscribe on YouTube",
    },
    gallery: {
      eyebrow: "Cake Gallery",
      title: "Crafted for every milestone",
      subtitle:
        "Explore our four signature collections, each available in 100% eggless or classic preparations, tailored to your flavor and celebration.",
      customizeBtn: "Customize Your Cake",
      showing: "Showing",
      filter: "Filter",
      allCakes: "All Cakes",
      payOnline: "Pay Online (UPI)",
      whatsapp: "WhatsApp",
      perKg: "/kg",
      photoLabelSuffix: "Photo",
      categoryHint: "Image placeholder (upload via /admin)",
      cakeHint: "Upload cake photo in /admin",
    },
    customize: {
      eyebrow: "Custom Cake Builder",
      title: "Customize your cake & order",
      subtitle:
        "Pick your celebration style, flavor, weight, and finishing touches. Get an instant affordable estimate and order directly on WhatsApp or continue to online UPI checkout.",
      step1: "1. Choose Style & Occasion",
      step2: "2. Sponge & Flavor",
      step3: "3. Preparation",
      eggless: "100% Eggless",
      classic: "Classic (Egg)",
      step4: "4. Select Weight",
      step5: "5. Cake Shape",
      step6: "6. Frosting Finish",
      messageLabel: "Message on Cake",
      messagePlaceholder: "e.g. Happy Birthday Ananya",
      notesLabel: "Colors or Theme Idea",
      notesPlaceholder: "e.g. Pastel pink & butterflies, less sugar",
      summaryEyebrow: "Your Custom Cake",
      shapeWord: "shape",
      messagePrefix: "Message",
      estimatedPrice: "Estimated Price",
      depositNotePrefix: "50% deposit",
      depositNoteSuffix: "or full UPI payment",
      orderWhatsapp: "Order Custom Cake on WhatsApp",
      payOnline: "Pay Online (UPI)",
      occasions: [
        {
          id: "birthday" as const,
          label: "Birthday Classic",
          categorySlug: "birthday-cakes",
          pricePerKg: 499,
          note: "Fresh cream or buttercream with custom message",
        },
        {
          id: "photo" as const,
          label: "Photo Cake",
          categorySlug: "photo-cakes",
          pricePerKg: 599,
          note: "Crisp edible photo print on fresh sponge",
        },
        {
          id: "theme" as const,
          label: "Custom Theme",
          categorySlug: "theme-cakes",
          pricePerKg: 699,
          note: "Tailored toppers, palette, and hand-piped details",
        },
        {
          id: "wedding" as const,
          label: "Wedding / Tiered",
          categorySlug: "wedding-cakes",
          pricePerKg: 799,
          note: "Multi-tier celebration centerpiece",
        },
      ],
      shapes: ["Round", "Heart", "Square", "Two-Tier"],
      frostings: [
        "Fresh Dairy Cream",
        "Whipped Buttercream",
        "Chocolate Ganache",
        "Semi-Fondant Finish",
      ],
    },
    steps: {
      eyebrow: "How to Preorder",
      title: "Three simple steps from studio to celebration",
      items: [
        {
          step: "01",
          title: "Choose design & flavor",
          description:
            "Pick from our Birthday, Wedding, Photo, or Theme collections, or message us on WhatsApp with a reference image and custom flavor notes.",
        },
        {
          step: "02",
          title: "Preorder your date (24 hrs ahead)",
          description:
            "Reserve your delivery slot at least 24 hours in advance using our quick UPI checkout or WhatsApp, and confirm with a 50% deposit or full payment.",
        },
        {
          step: "03",
          title: "Delivered fresh in Prayagraj",
          description:
            "Chef Pushkar personally inspects your cake before dispatch, and our team delivers it chilled and on time right to your doorstep.",
        },
      ],
    },
    contact: {
      eyebrow: "Delivery & Contact",
      title: "Delivering across Prayagraj with care",
      subtitle:
        "We hand-deliver fresh, chilled preorders across Prayagraj with dedicated coverage in:",
      areas: [
        "Khuldabad",
        "Chowk",
        "Mundera",
        "Sulem Sarai",
        "Kareli",
        "Civil Lines",
        "Allahabad University Area",
        "Katra",
        "George Town",
        "Naini",
        "Jhunsi",
        "& Nearby Localities",
      ],
      cardTitle: "Get in Touch",
      phoneLabel: "Phone / WhatsApp",
      chatWhatsapp: "Chat on WhatsApp",
      locationLabel: "Location",
      locationValue: "Prayagraj, Uttar Pradesh",
      instagramLabel: "Instagram",
      youtubeLabel: "YouTube",
      youtubeName: "Prayagi Food Kitchen",
      preorderBtn: "Preorder Now",
    },
    footer: {
      tagline: "Prayagraj · Baked fresh, delivered with care.",
      followNote:
        "Follow for more creative food recipes and good food tips, and subscribe to our channel.",
      admin: "Admin",
      youtube: "YouTube",
    },
    modal: {
      eyebrow: "Quick Preorder Checkout",
      title: "Pay Online (UPI)",
      closeLabel: "Close checkout",
      nameLabel: "1. Full Name *",
      namePlaceholder: "e.g. Ananya Mishra",
      phoneLabel: "2. Mobile Number *",
      phonePlaceholder: "10-digit mobile",
      dateLabel: "3. Delivery Date & Time *",
      areaLabel: "Prayagraj Locality *",
      addressLabel: "4. Delivery Address & Landmark *",
      addressPlaceholder: "House/Flat No., Street, Landmark in Prayagraj",
      depositTitle: "50% UPI Deposit",
      depositSubPrefix: "Pay ₹",
      depositSubSuffix: "now",
      fullTitle: "100% Full Payment",
      payBtnPrefix: "Pay ₹",
      payBtnSuffix: "via UPI / Razorpay",
      processing: "Processing Preorder...",
      whatsappFallback: "Or complete this order directly on WhatsApp",
      confirmedTitle: "Preorder Confirmed! Ref #",
      eggless: "100% Eggless",
      classic: "Classic",
    },
  },
  hi: {
    brand: "प्रयागीफूड केक्स",
    city: "प्रयागराज",
    nav: {
      cakes: "केक",
      customize: "कस्टमाइज़",
      chef: "शेफ",
      howToOrder: "ऑर्डर कैसे करें",
      contact: "संपर्क",
      preorderNow: "प्री-ऑर्डर करें",
    },
    hero: {
      badge: "ताज़ा कस्टम केक · प्रयागराज",
      headlines: [
        "हर जश्न में प्यार की मिठास।",
        "अपनों के लिए ताज़ा, घर जैसा स्वाद।",
        "दिल से बेक किए गए कस्टम केक।",
        "प्रयागराज की हर खुशी का साथी।",
      ],
      ctaPreorder: "अपना केक ऑर्डर करें",
      ctaDesigns: "डिज़ाइन देखें",
      whatsapp: "व्हाट्सऐप",
      stat1Label: "अब तक के जश्न",
      stat1Value: "25+ केक डिलीवर",
      stat2Label: "शुद्ध तैयारी",
      stat2Value: "100% ताज़ा और एगलेस",
      stat3Label: "अग्रिम बुकिंग",
      stat3Value: "24 घंटे में प्री-ऑर्डर डिलीवरी",
      slideHintMobile: "स्लाइड या टैप करें",
      slideHintDesktop: "कर्सर घुमाएं या क्लिक करें",
      slideFooterLeft: "प्रयागराज में रोज़ाना ताज़ा बेक",
      slideFooterRight: "प्रीमियम चॉकलेट और असली मक्खन",
    },
    why: {
      eyebrow: "प्रयागीफूड केक्स क्यों चुनें",
      title: "हर जश्न में हमारे चार पक्के वादे",
      subtitle:
        "जानिए प्रयागराज में हमारा किचन खास क्यों है। स्क्रॉल करें और हर परत की खासियत देखें।",
      cards: [
        {
          number: "01",
          tag: "शुद्ध स्वाद",
          title: "हमेशा बेहतरीन और असली सामग्री",
          body: "असली मक्खन, बेल्जियन चॉकलेट और ताज़ा डेयरी क्रीम का उपयोग। न कोई कम्पाउंड चॉकलेट, न कोई बनावटी प्रीमिक्स।",
          highlights: [
            "असली अमूल और कल्चर्ड बटर",
            "प्रीमियम चॉकलेट गनाश",
            "100% एगलेस और ताज़ा स्पंज",
          ],
        },
        {
          number: "02",
          tag: "कस्टम डिज़ाइन",
          title: "आपकी पसंद के अनुसार हर केक",
          body: "बर्थडे थीम, एडबिल फोटो केक से लेकर शादी के मल्टी-टियर केक तक, हर डिज़ाइन आपके खास मौके के हिसाब से तैयार किया जाता है।",
          highlights: [
            "कस्टम थीम और फ़ॉन्डेंट डिज़ाइन",
            "शादी और एनिवर्सरी टियर केक",
            "मनचाहे फ्लेवर की सलाह",
          ],
        },
        {
          number: "03",
          tag: "किफ़ायती दाम",
          title: "बेहतरीन क्वालिटी, ईमानदार कीमत",
          body: "बिना किसी फालतू महंगे चार्ज के सीधे किचन से ताज़ा केक। साफ-सुथरे प्रति किलोग्राम रेट ताकि हर परिवार आसानी से ऑर्डर कर सके।",
          highlights: [
            "सीधे किचन से वाजिब कीमत",
            "कोई छिपा हुआ डिज़ाइन चार्ज नहीं",
            "50% एडवांस या पूरा UPI पेमेंट",
          ],
        },
        {
          number: "04",
          tag: "प्रयागराज भरोसा",
          title: "समय पर डिलीवरी की पूरी ज़िम्मेदारी",
          body: "हर ऑर्डर डिलीवरी से कुछ ही घंटे पहले ताज़ा बेक किया जाता है और सिविल लाइंस, कटरा, नैनी, झूंसी व आसपास सुरक्षित पहुंचाया जाता है।",
          highlights: [
            "24 घंटे पहले प्री-ऑर्डर सुविधा",
            "ठंडा और सुरक्षित हैंड-डिलीवरी",
            "डिलीवरी से पहले शेफ द्वारा जांच",
          ],
        },
      ],
    },
    chef: {
      eyebrow: "शेफ से मिलें",
      name: "शेफ पुष्कर कुमार केसरवानी",
      bio1: "वर्षों के व्यावहारिक बेकिंग अनुभव के साथ, शेफ पुष्कर प्रयागीफूड केक्स में स्पंज से लेकर आखिरी सजावट तक हर केक खुद तैयार करते हैं। हर ऑर्डर डिलीवरी वाले दिन ही ताज़ा बनाया जाता है।",
      bio2: "प्रयागराज किचन से केक निकलने से पहले शेफ पुष्कर खुद उसकी मिठास, सॉफ्टनेस और फिनिशिंग जांचते हैं। चाहे 100% एगलेस बर्थडे केक हो या शादी का कस्टम केक, आप सीधे बनाने वाले शेफ से जुड़ते हैं।",
      points: [
        "रोज़ाना ऑर्डर पर ताज़ा बेकिंग",
        "डिलीवरी से पहले शेफ द्वारा जांच",
        "कस्टम फ्लेवर और डिज़ाइन सलाह",
        "100% एगलेस विकल्प हमेशा उपलब्ध",
      ],
      kitchenLabel: "प्रयागी फूड किचन",
      kitchenBio:
        "कस्टम केक के अलावा शेफ पुष्कर अपने यूट्यूब चैनल और इंस्टाग्राम पर स्वादिष्ट घरेलू रेसिपी, पारंपरिक मिठाइयां (रसगुल्ला, गुझिया), स्ट्रीट स्टाइल स्नैक्स और आसान कुकिंग टिप्स साझा करते हैं। नई और क्रिएटिव रेसिपी व बढ़िया फूड टिप्स के लिए फॉलो करें और चैनल को सब्सक्राइब करें।",
      subscribeYt: "YouTube सब्सक्राइब करें",
    },
    gallery: {
      eyebrow: "केक गैलरी",
      title: "हर खास मौके के लिए खास केक",
      subtitle:
        "हमारी चारों कलेक्शन देखें। हर केक 100% एगलेस या क्लासिक विकल्प और आपके मनपसंद फ्लेवर में उपलब्ध है।",
      customizeBtn: "अपना केक कस्टमाइज़ करें",
      showing: "दिख रहा है",
      filter: "चुनें",
      allCakes: "सभी केक",
      payOnline: "ऑनलाइन भुगतान (UPI)",
      whatsapp: "व्हाट्सऐप",
      perKg: "/किलो",
      photoLabelSuffix: "फोटो",
      categoryHint: "इमेज प्लेसहोल्डर (/admin से अपलोड करें)",
      cakeHint: "/admin से केक फोटो अपलोड करें",
    },
    customize: {
      eyebrow: "कस्टम केक बिल्डर",
      title: "अपना केक कस्टमाइज़ करें और ऑर्डर दें",
      subtitle:
        "अपना स्टाइल, फ्लेवर, वज़न और सजावट चुनें। तुरंत किफ़ायती अनुमानित कीमत देखें और व्हाट्सऐप या ऑनलाइन UPI से ऑर्डर करें।",
      step1: "1. स्टाइल और अवसर चुनें",
      step2: "2. स्पंज और फ्लेवर",
      step3: "3. तैयारी का प्रकार",
      eggless: "100% एगलेस",
      classic: "क्लासिक (एग)",
      step4: "4. वज़न चुनें",
      step5: "5. केक का आकार",
      step6: "6. क्रीम और फिनिशिंग",
      messageLabel: "केक पर लिखने वाला संदेश",
      messagePlaceholder: "जैसे: Happy Birthday Ananya",
      notesLabel: "रंग या थीम का आइडिया",
      notesPlaceholder: "जैसे: पेस्टल पिंक और तितली, कम मीठा",
      summaryEyebrow: "आपका कस्टम केक",
      shapeWord: "आकार",
      messagePrefix: "संदेश",
      estimatedPrice: "अनुमानित कीमत",
      depositNotePrefix: "50% एडवांस",
      depositNoteSuffix: "या पूरा UPI भुगतान",
      orderWhatsapp: "व्हाट्सऐप पर कस्टम केक ऑर्डर करें",
      payOnline: "ऑनलाइन भुगतान (UPI)",
      occasions: [
        {
          id: "birthday" as const,
          label: "बर्थडे क्लासिक",
          categorySlug: "birthday-cakes",
          pricePerKg: 499,
          note: "कस्टम मैसेज के साथ फ्रेश क्रीम या बटरक्रीम",
        },
        {
          id: "photo" as const,
          label: "फोटो केक",
          categorySlug: "photo-cakes",
          pricePerKg: 599,
          note: "ताज़ा स्पंज पर साफ एडबिल फोटो प्रिंट",
        },
        {
          id: "theme" as const,
          label: "कस्टम थीम",
          categorySlug: "theme-cakes",
          pricePerKg: 699,
          note: "खास टॉपर, रंग और हैंड-पाइप्ड डिज़ाइन",
        },
        {
          id: "wedding" as const,
          label: "शादी / मल्टी-टियर",
          categorySlug: "wedding-cakes",
          pricePerKg: 799,
          note: "बड़े जश्न के लिए मल्टी-टियर केक",
        },
      ],
      shapes: ["गोल (Round)", "दिल (Heart)", "चौकोर (Square)", "दो-टियर (Two-Tier)"],
      frostings: [
        "ताज़ा डेयरी क्रीम",
        "व्हिप्ड बटरक्रीम",
        "चॉकलेट गनाश",
        "सेमी-फ़ॉन्डेंट फिनिश",
      ],
    },
    steps: {
      eyebrow: "ऑर्डर कैसे करें",
      title: "स्टूडियो से आपके जश्न तक सिर्फ 3 आसान कदम",
      items: [
        {
          step: "01",
          title: "डिज़ाइन और फ्लेवर चुनें",
          description:
            "बर्थडे, वेडिंग, फोटो या थीम कलेक्शन में से चुनें, या अपनी पसंद की फोटो के साथ व्हाट्सऐप पर संपर्क करें।",
        },
        {
          step: "02",
          title: "तारीख बुक करें (24 घंटे पहले)",
          description:
            "ऑनलाइन UPI या व्हाट्सऐप के ज़रिए कम से कम 24 घंटे पहले अपना स्लॉट बुक करें और 50% या पूरा भुगतान करें।",
        },
        {
          step: "03",
          title: "प्रयागराज में ताज़ा डिलीवरी",
          description:
            "डिस्पैच से पहले शेफ पुष्कर खुद केक जांचते हैं, और हमारी टीम समय पर आपके घर तक सुरक्षित डिलीवरी करती है।",
        },
      ],
    },
    contact: {
      eyebrow: "डिलीवरी और संपर्क",
      title: "पूरे प्रयागराज में भरोसेमंद डिलीवरी",
      subtitle:
        "हम प्रयागराज के इन प्रमुख क्षेत्रों में ताज़ा और ठंडे प्री-ऑर्डर केक खुद पहुंचाते हैं:",
      areas: [
        "खुल्दाबाद",
        "चौक",
        "मुंडेरा",
        "सुलेम सराय",
        "करेली",
        "सिविल लाइंस",
        "इलाहाबाद यूनिवर्सिटी क्षेत्र",
        "कटरा",
        "जॉर्ज टाउन",
        "नैनी",
        "झूंसी",
        "और आसपास के क्षेत्र",
      ],
      cardTitle: "संपर्क करें",
      phoneLabel: "फ़ोन / व्हाट्सऐप",
      chatWhatsapp: "व्हाट्सऐप पर चैट करें",
      locationLabel: "पता",
      locationValue: "प्रयागराज, उत्तर प्रदेश",
      instagramLabel: "इंस्टाग्राम",
      youtubeLabel: "यूट्यूब",
      youtubeName: "प्रयागी फूड किचन",
      preorderBtn: "प्री-ऑर्डर करें",
    },
    footer: {
      tagline: "प्रयागराज · ताज़ा बेक, प्यार से डिलीवर।",
      followNote:
        "नई और क्रिएटिव फूड रेसिपी व बढ़िया कुकिंग टिप्स के लिए फॉलो करें और चैनल को सब्सक्राइब करें।",
      admin: "एडमिन",
      youtube: "यूट्यूब",
    },
    modal: {
      eyebrow: "त्वरित प्री-ऑर्डर चेकआउट",
      title: "ऑनलाइन भुगतान (UPI)",
      closeLabel: "चेकआउट बंद करें",
      nameLabel: "1. पूरा नाम *",
      namePlaceholder: "जैसे: अनन्या मिश्रा",
      phoneLabel: "2. मोबाइल नंबर *",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      dateLabel: "3. डिलीवरी की तारीख और समय *",
      areaLabel: "प्रयागराज का क्षेत्र *",
      addressLabel: "4. पूरा पता और लैंडमार्क *",
      addressPlaceholder: "मकान नंबर, गली, प्रयागराज का लैंडमार्क",
      depositTitle: "50% UPI एडवांस",
      depositSubPrefix: "अभी ₹",
      depositSubSuffix: "दें",
      fullTitle: "100% पूरा भुगतान",
      payBtnPrefix: "UPI / Razorpay से ₹",
      payBtnSuffix: "भुगतान करें",
      processing: "ऑर्डर प्रोसेस हो रहा है...",
      whatsappFallback: "या सीधे व्हाट्सऐप पर यह ऑर्डर पूरा करें",
      confirmedTitle: "प्री-ऑर्डर कन्फर्म हो गया! रेफ़ #",
      eggless: "100% एगलेस",
      classic: "क्लासिक",
    },
  },
} as const;
