/**
 * Treatment area interface
 */
export interface TreatmentArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  conditions: string[];
  conditionKeys?: string[];
}

/**
 * Testimonial interface
 */
export interface Testimonial {
  id: string;
  name: string;
  condition: string;
  content: string;
  rating: number;
}

/**
 * Appointment form data
 */
export interface AppointmentFormData {
  name: string;
  age: number;
  email: string;
  phone: string;
  issue: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
}

/**
 * Contact information
 */
export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}

/**
 * Navigation link
 */
export interface NavLink {
  href: string;
  label: string;
}
