"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO, SITE_CONFIG } from "@/constants/data";

/**
 * Contact page component
 */
export default function ContactPage() {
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
              Get in <span className="text-healing-600">Touch</span>
            </h1>
            <p className="body-large text-muted-foreground">
              We&apos;re here to answer your questions and help you start your 
              journey to natural wellness.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Information */}
      <Section className="bg-white">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: MapPin,
                title: "Visit Us",
                content: CONTACT_INFO.address,
                action: null,
              },
              {
                icon: Phone,
                title: "Call Us",
                content: CONTACT_INFO.phone,
                action: `tel:${CONTACT_INFO.phone}`,
              },
              {
                icon: Mail,
                title: "Email Us",
                content: CONTACT_INFO.email,
                action: `mailto:${CONTACT_INFO.email}`,
              },
              {
                icon: MessageSquare,
                title: "WhatsApp",
                content: "Quick Response",
                action: `https://wa.me/${CONTACT_INFO.whatsapp}`,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              const content = (
                <Card className="h-full hover:shadow-lg transition-shadow group">
                  <CardContent className="pt-6 text-center space-y-4">
                    <div className="w-14 h-14 bg-healing-100 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-healing-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.content}</p>
                    </div>
                  </CardContent>
                </Card>
              );

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {item.action ? (
                    <a
                      href={item.action}
                      target={item.action.startsWith("http") ? "_blank" : undefined}
                      rel={item.action.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-healing-600" />
                    Our Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video w-full bg-nature-100 rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2973835216893!2d77.20924931508047!3d28.627981282422913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd371c0e9c0b%3A0xefc6b47f1c6e02d9!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Clinic Location"
                    ></iframe>
                  </div>
                  <div className="mt-4 p-4 bg-nature-50 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Hours & Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Working Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-healing-600" />
                    Working Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-3 border-b">
                      <span className="font-medium">Monday - Friday</span>
                      <span className="text-healing-600 font-semibold">
                        {CONTACT_INFO.hours.weekdays}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b">
                      <span className="font-medium">Saturday</span>
                      <span className="text-healing-600 font-semibold">
                        {CONTACT_INFO.hours.saturday}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="font-medium">Sunday</span>
                      <span className="text-red-600 font-semibold">
                        {CONTACT_INFO.hours.sunday}
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 space-y-2">
                    <p className="text-sm text-muted-foreground">
                      ✨ Walk-ins welcome during working hours
                    </p>
                    <p className="text-sm text-muted-foreground">
                      📅 Appointments preferred to avoid waiting
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-gradient-to-br from-healing-50 to-healing-100 border-healing-200">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a href={`tel:${CONTACT_INFO.phone}`}>
                    <Button variant="default" className="w-full gap-2" size="lg">
                      <Phone className="w-5 h-5" />
                      Call Us Now
                    </Button>
                  </a>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello, I would like to know more about your homoeopathic treatments.`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="w-full gap-2 bg-white"
                      size="lg"
                    >
                      <MessageSquare className="w-5 h-5" />
                      WhatsApp Chat
                    </Button>
                  </a>
                  <a href={`mailto:${CONTACT_INFO.email}`}>
                    <Button
                      variant="outline"
                      className="w-full gap-2 bg-white"
                      size="lg"
                    >
                      <Mail className="w-5 h-5" />
                      Send Email
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Emergency Note */}
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="pt-6">
                  <p className="text-sm text-yellow-800 font-medium">
                    ⚠️ For medical emergencies, please visit the nearest hospital 
                    or call emergency services.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* FAQ / Common Questions */}
      <Section className="bg-nature-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 className="heading-2">Frequently Asked Questions</h2>
              <p className="body-large text-muted-foreground">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Do I need an appointment?",
                  a: "While walk-ins are welcome, we recommend booking an appointment to avoid waiting time and ensure dedicated attention from our practitioners.",
                },
                {
                  q: "What should I bring to my first consultation?",
                  a: "Please bring any previous medical reports, current medications, and a list of your symptoms. This helps us understand your case better.",
                },
                {
                  q: "How long is a consultation?",
                  a: "First consultations typically last 30-45 minutes to ensure we understand your complete health history. Follow-ups are usually 15-20 minutes.",
                },
                {
                  q: "Do you offer online consultations?",
                  a: "Yes, we provide video consultations for follow-up appointments and for patients who cannot visit in person. Contact us to schedule one.",
                },
                {
                  q: "Is parking available?",
                  a: "Yes, we have parking facilities available for our patients. Street parking is also available nearby.",
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{faq.q}</h3>
                      <p className="text-sm text-muted-foreground">{faq.a}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-healing-600 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto space-y-6"
          >
            <h2 className="heading-2 text-white">Ready to Get Started?</h2>
            <p className="body-large text-healing-100">
              Book your consultation today and take the first step towards 
              natural, lasting wellness.
            </p>
            <a href="/appointment">
              <Button size="xl" variant="secondary" className="gap-2 group">
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                Book Appointment
              </Button>
            </a>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
}
