"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CONTACT_INFO } from "@/constants/data";

/**
 * Form validation schema
 */
const appointmentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.coerce.number().min(1, "Age must be valid").max(120, "Age must be valid"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  issue: z.string().min(3, "Please select or describe your issue"),
  message: z.string().optional(),
  preferredDate: z.string().min(1, "Please select a date"),
  preferredTime: z.string().min(1, "Please select a time"),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

/**
 * Appointment booking page
 */
export default function AppointmentPage() {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log("Appointment Data:", data);
    setIsSubmitted(true);
    setIsSubmitting(false);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-healing-50 via-white to-nature-50 py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <h1 className="heading-1">
              Book Your <span className="text-healing-600">Appointment</span>
            </h1>
            <p className="body-large text-muted-foreground">
              Take the first step towards natural healing. Schedule a consultation 
              with our experienced homoeopathic practitioners.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Appointment Form */}
      <Section className="bg-white">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-healing-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-healing-600" />
                    </div>
                    Appointment Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mb-6 p-4 bg-healing-50 border-2 border-healing-200 rounded-lg flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-healing-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-healing-700">
                          Appointment Request Submitted!
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Thank you for booking with us. We&apos;ll contact you shortly 
                          to confirm your appointment.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">Personal Information</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Full Name *
                          </Label>
                          <Input
                            id="name"
                            {...register("name")}
                            placeholder="Enter your full name"
                            className={errors.name ? "border-red-500" : ""}
                          />
                          {errors.name && (
                            <p className="text-sm text-red-600">{errors.name.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="age">Age *</Label>
                          <Input
                            id="age"
                            type="number"
                            {...register("age")}
                            placeholder="Enter your age"
                            className={errors.age ? "border-red-500" : ""}
                          />
                          {errors.age && (
                            <p className="text-sm text-red-600">{errors.age.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="your.email@example.com"
                            className={errors.email ? "border-red-500" : ""}
                          />
                          {errors.email && (
                            <p className="text-sm text-red-600">{errors.email.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone" className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Phone Number *
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            {...register("phone")}
                            placeholder="+91 98765 43210"
                            className={errors.phone ? "border-red-500" : ""}
                          />
                          {errors.phone && (
                            <p className="text-sm text-red-600">{errors.phone.message}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Health Information */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-lg">Health Information</h3>
                      
                      <div className="space-y-2">
                        <Label htmlFor="issue">Primary Health Concern *</Label>
                        <select
                          id="issue"
                          {...register("issue")}
                          className={`flex h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                            errors.issue ? "border-red-500" : ""
                          }`}
                        >
                          <option value="">Select a concern</option>
                          <option value="womens-health">Women&apos;s Health (PCOS, Periods, etc.)</option>
                          <option value="skin">Skin Conditions</option>
                          <option value="hair">Hair Fall / Hair Issues</option>
                          <option value="veterinary">Veterinary Care</option>
                          <option value="chronic">Chronic Conditions</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.issue && (
                          <p className="text-sm text-red-600">{errors.issue.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4" />
                          Additional Details (Optional)
                        </Label>
                        <Textarea
                          id="message"
                          {...register("message")}
                          placeholder="Please describe your symptoms or concerns..."
                          rows={4}
                        />
                      </div>
                    </div>

                    {/* Appointment Timing */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-lg">Preferred Appointment Time</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="preferredDate" className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Preferred Date *
                          </Label>
                          <Input
                            id="preferredDate"
                            type="date"
                            {...register("preferredDate")}
                            min={new Date().toISOString().split("T")[0]}
                            className={errors.preferredDate ? "border-red-500" : ""}
                          />
                          {errors.preferredDate && (
                            <p className="text-sm text-red-600">
                              {errors.preferredDate.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="preferredTime" className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Preferred Time *
                          </Label>
                          <select
                            id="preferredTime"
                            {...register("preferredTime")}
                            className={`flex h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                              errors.preferredTime ? "border-red-500" : ""
                            }`}
                          >
                            <option value="">Select a time</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="12:00">12:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                            <option value="17:00">5:00 PM</option>
                            <option value="18:00">6:00 PM</option>
                          </select>
                          {errors.preferredTime && (
                            <p className="text-sm text-red-600">
                              {errors.preferredTime.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        "Book Appointment"
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      * Required fields. We&apos;ll contact you to confirm your appointment 
                      within 24 hours.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Clinic Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Clinic Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Monday - Friday</span>
                    <span className="text-sm font-medium">{CONTACT_INFO.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Saturday</span>
                    <span className="text-sm font-medium">{CONTACT_INFO.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Sunday</span>
                    <span className="text-sm font-medium text-red-600">
                      {CONTACT_INFO.hours.sunday}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="bg-healing-50 border-healing-200">
                <CardHeader>
                  <CardTitle className="text-lg">Need Immediate Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    For urgent consultations, call us directly or send a WhatsApp message.
                  </p>
                  <div className="space-y-2">
                    <a href={`tel:${CONTACT_INFO.phone}`}>
                      <Button variant="outline" className="w-full gap-2">
                        <Phone className="w-4 h-4" />
                        Call Now
                      </Button>
                    </a>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="default" className="w-full gap-2">
                        <MessageSquare className="w-4 h-4" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What to Expect</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      "Detailed case taking (30-45 minutes)",
                      "Comprehensive health assessment",
                      "Personalized treatment plan",
                      "Follow-up consultation schedule",
                      "Dietary and lifestyle guidance",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-healing-600 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
