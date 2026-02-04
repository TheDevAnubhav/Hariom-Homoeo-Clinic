"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Sparkles, PawPrint, CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TREATMENT_AREAS } from "@/constants/data";

const iconMap = {
  Heart,
  Sparkles,
  PawPrint,
};

/**
 * Treatments page component
 */
export default function TreatmentsPage() {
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
              Our <span className="text-healing-600">Treatment Specializations</span>
            </h1>
            <p className="body-large text-muted-foreground">
              Comprehensive homoeopathic care tailored to your unique needs
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Treatment Areas */}
      {TREATMENT_AREAS.map((area, index) => {
        const Icon = iconMap[area.icon as keyof typeof iconMap];
        const isEven = index % 2 === 0;

        return (
          <Section
            key={area.id}
            className={isEven ? "bg-white" : "bg-nature-50"}
          >
            <Container>
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={isEven ? "order-1" : "order-2"}
                >
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-3 bg-healing-100 px-5 py-3 rounded-full">
                      <Icon className="w-6 h-6 text-healing-600" />
                      <span className="text-sm font-semibold text-healing-700">
                        Specialization {index + 1}
                      </span>
                    </div>

                    <h2 className="heading-2">{area.title}</h2>
                    <p className="body-large text-muted-foreground">
                      {area.description}
                    </p>

                    {/* Benefits */}
                    <div>
                      <h3 className="heading-4 mb-4">Treatment Benefits</h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {area.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-healing-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href="/appointment">
                      <Button size="lg" className="gap-2 group">
                        Book Consultation
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>

                {/* Conditions Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={isEven ? "order-2" : "order-1"}
                >
                  <Card className="hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-healing-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-healing-600" />
                        </div>
                        Conditions We Treat
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {area.conditions.map((condition) => (
                          <div
                            key={condition}
                            className="flex items-start gap-2 p-3 rounded-lg bg-nature-50 hover:bg-nature-100 transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4 text-healing-600 mt-1 flex-shrink-0" />
                            <span className="text-sm font-medium">
                              {condition}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </Container>
          </Section>
        );
      })}

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-healing-600 to-healing-700 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto space-y-8"
          >
            <h2 className="heading-2 text-white">
              Not Sure Which Treatment is Right for You?
            </h2>
            <p className="body-large text-healing-100">
              Book a consultation and let our experienced practitioners guide you 
              towards the best treatment plan for your specific needs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/appointment">
                <Button size="xl" variant="secondary" className="gap-2 group">
                  Book Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="xl"
                  variant="outline"
                  className="gap-2 bg-transparent text-white border-white hover:bg-white hover:text-healing-600"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>
    </main>
  );
}
