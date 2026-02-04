import type { TreatmentArea, Testimonial, ContactInfo, NavLink } from "@/types";

/**
 * Site configuration
 */
export const SITE_CONFIG = {
  name: "Hariom Homoeo Clinic",
  tagline: "Natural Healing, Lasting Wellness",
  description:
    "Expert homoeopathic treatment for women's health, skin conditions, and veterinary care. Evidence-based, personalized healing for lasting results.",
  url: "https://hariomhomoeoclinic.com",
  phone: "+91 98765 43210",
  email: "contact@hariomhomoeoclinic.com",
  whatsapp: "+919876543210",
};

/**
 * Navigation links
 */
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/appointment", label: "Book Appointment" },
  { href: "/contact", label: "Contact" },
];

/**
 * Treatment areas
 */
export const TREATMENT_AREAS: TreatmentArea[] = [
  {
    id: "womens",
    title: "Women's Health",
    description:
      "Specialized homoeopathic care for women's health concerns, focusing on hormonal balance and reproductive wellness.",
    icon: "Heart",
    benefits: [
      "Hormonal balance without side effects",
      "Personalized treatment plans",
      "Safe and natural healing",
      "Long-term wellness focus",
    ],
    conditions: [
      "PCOS (Polycystic Ovary Syndrome)",
      "Irregular menstrual cycles",
      "Menstrual pain and PMS",
      "Menopausal symptoms",
      "Fertility support",
      "Hormonal imbalances",
      "Thyroid disorders",
      "Endometriosis",
    ],
    conditionKeys: [
      "condition.pcos",
      "condition.irregular",
      "condition.menstrual",
      "condition.menopause",
    ],
  },
  {
    id: "skin",
    title: "Skin & Hair Care",
    description:
      "Comprehensive treatment for skin and hair conditions using constitutional homoeopathy for lasting results.",
    icon: "Sparkles",
    benefits: [
      "Root cause treatment",
      "No harmful chemicals",
      "Lasting improvements",
      "Holistic skin health",
    ],
    conditions: [
      "Acne and pimples",
      "Eczema and dermatitis",
      "Psoriasis",
      "Vitiligo and pigmentation",
      "Hair fall and alopecia",
      "Dandruff and scalp issues",
      "Warts and moles",
      "Allergic skin reactions",
    ],
    conditionKeys: [
      "condition.acne",
      "condition.eczema",
      "condition.psoriasis",
      "condition.vitiligo",
    ],
  },
  {
    id: "vet",
    title: "Veterinary Homoeopathy",
    description:
      "Safe and effective homoeopathic treatments for your beloved pets and livestock animals.",
    icon: "PawPrint",
    benefits: [
      "Safe for all animals",
      "No side effects",
      "Stress-free treatment",
      "Boosts natural immunity",
    ],
    conditions: [
      "Digestive issues",
      "Skin allergies and infections",
      "Respiratory problems",
      "Behavioral issues",
      "Joint and mobility problems",
      "Post-surgery recovery",
      "Chronic conditions",
      "General wellness support",
    ],
    conditionKeys: [
      "condition.digestive",
      "condition.skinAllergies",
      "condition.respiratory",
      "condition.behavioral",
    ],
  },
];

/**
 * Testimonials
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    condition: "PCOS",
    content:
      "After struggling with PCOS for years, Hariom Homoeo Clinic gave me hope. The treatment was gentle, personalized, and incredibly effective. My cycles are now regular, and I feel healthier than ever!",
    rating: 5,
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    condition: "Skin Psoriasis",
    content:
      "I had tried everything for my psoriasis. The homoeopathic approach here treated the root cause, not just the symptoms. My skin has improved dramatically, and I'm finally comfortable again.",
    rating: 5,
  },
  {
    id: "3",
    name: "Anjali Verma",
    condition: "Pet Care - Dog Allergy",
    content:
      "My dog had severe skin allergies and nothing worked. The veterinary homoeopathy treatment was amazing! No side effects, and my pet is happy and healthy now. Highly recommend!",
    rating: 5,
  },
  {
    id: "4",
    name: "Meera Patel",
    condition: "Hair Fall",
    content:
      "Losing hair was affecting my confidence. The holistic treatment not only reduced hair fall but also improved my overall health. The doctors truly care about their patients.",
    rating: 5,
  },
];

/**
 * Contact information
 */
export const CONTACT_INFO: ContactInfo = {
  address: "123 Wellness Street, Green Park, New Delhi - 110016, India",
  phone: "+91 98765 43210",
  email: "contact@hariomhomoeoclinic.com",
  whatsapp: "+919876543210",
  hours: {
    weekdays: "9:00 AM - 7:00 PM",
    saturday: "9:00 AM - 5:00 PM",
    sunday: "Closed",
  },
};

/**
 * Why choose us reasons
 */
export const WHY_CHOOSE_US = [
  {
    title: "Natural & Safe",
    titleKey: "natural",
    description:
      "Homoeopathic medicines are natural, gentle, and free from harmful side effects, suitable for all ages.",
    icon: "Leaf",
  },
  {
    title: "Root Cause Treatment",
    titleKey: "root",
    description:
      "We don't just suppress symptoms – we treat the underlying cause for lasting healing and wellness.",
    icon: "Target",
  },
  {
    title: "Personalized Care",
    titleKey: "personalized",
    description:
      "Every patient is unique. We create individualized treatment plans based on your specific needs.",
    icon: "User",
  },
  {
    title: "Experienced Practitioners",
    titleKey: "experienced",
    description:
      "Our team has years of experience in classical homoeopathy with proven results across various conditions.",
    icon: "Award",
  },
  {
    title: "Holistic Approach",
    titleKey: "holistic",
    description:
      "We consider your physical, mental, and emotional health for comprehensive healing and balance.",
    icon: "Heart",
  },
  {
    title: "Long-term Results",
    titleKey: "longterm",
    description:
      "Focus on sustainable wellness rather than quick fixes, ensuring lasting improvements in your health.",
    icon: "TrendingUp",
  },
];
