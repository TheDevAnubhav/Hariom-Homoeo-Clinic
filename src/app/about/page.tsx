"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Award,
  Users,
  Target,
  Stethoscope,
  BookOpen,
  Leaf,
  Shield,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";

/**
 * About page component
 */
export default function AboutPage() {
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
              About <span className="text-healing-600">Hariom Homoeo Clinic</span>
            </h1>
            <p className="body-large text-muted-foreground">
              A journey of healing, compassion, and natural wellness through 
              evidence-based homoeopathy
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Our Story */}
      <Section className="bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-healing-100 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5 text-healing-600" />
                <span className="text-sm font-medium text-healing-700">Our Story</span>
              </div>
              <h2 className="heading-2">Healing Lives Since 2015</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hariom Homoeo Clinic was founded with a simple yet powerful vision: 
                  to provide natural, effective healing that addresses the root cause 
                  of health issues, not just their symptoms.
                </p>
                <p>
                  What started as a small practice dedicated to women&apos;s health has 
                  grown into a trusted healthcare destination, serving hundreds of 
                  families and their beloved pets. Our journey has been guided by 
                  the principles of classical homoeopathy, compassionate care, and 
                  an unwavering commitment to patient wellness.
                </p>
                <p>
                  Over the years, we&apos;ve specialized in treating complex conditions 
                  like PCOS, hormonal imbalances, chronic skin issues, and veterinary 
                  ailments – areas where conventional medicine often falls short. 
                  Our holistic approach considers every aspect of your health, ensuring 
                  treatments that are personalized, safe, and sustainable.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              <Card className="bg-healing-50 border-healing-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-healing-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-healing-600" />
                  </div>
                  <div className="text-3xl font-bold text-healing-600 font-display">1000+</div>
                  <div className="text-sm text-muted-foreground mt-2">Happy Patients</div>
                </CardContent>
              </Card>

              <Card className="bg-nature-50 border-nature-200 mt-8">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-nature-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-healing-600" />
                  </div>
                  <div className="text-3xl font-bold text-healing-600 font-display">10+</div>
                  <div className="text-sm text-muted-foreground mt-2">Years Experience</div>
                </CardContent>
              </Card>

              <Card className="bg-nature-50 border-nature-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-nature-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-healing-600" />
                  </div>
                  <div className="text-3xl font-bold text-healing-600 font-display">95%</div>
                  <div className="text-sm text-muted-foreground mt-2">Success Rate</div>
                </CardContent>
              </Card>

              <Card className="bg-healing-50 border-healing-200 mt-8">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-healing-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Stethoscope className="w-8 h-8 text-healing-600" />
                  </div>
                  <div className="text-3xl font-bold text-healing-600 font-display">3</div>
                  <div className="text-sm text-muted-foreground mt-2">Specializations</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Our Approach */}
      <Section className="bg-nature-50">
        <Container>
          <div className="text-center mb-16 space-y-4">
            <h2 className="heading-2">Our Treatment Approach</h2>
            <p className="body-large text-muted-foreground max-w-2xl mx-auto">
              Evidence-based homoeopathy with a personalized touch
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Classical Homoeopathy",
                description:
                  "We follow the time-tested principles of classical homoeopathy, focusing on constitutional treatment that addresses your unique physical, mental, and emotional profile.",
              },
              {
                icon: Heart,
                title: "Holistic Assessment",
                description:
                  "Every consultation involves a comprehensive evaluation of your complete health history, lifestyle, diet, stress levels, and emotional wellbeing.",
              },
              {
                icon: Target,
                title: "Root Cause Treatment",
                description:
                  "Rather than suppressing symptoms, we identify and treat the underlying cause of your condition for long-lasting healing and wellness.",
              },
              {
                icon: Leaf,
                title: "Natural & Safe",
                description:
                  "Homoeopathic medicines are prepared from natural substances and are completely safe with no side effects, suitable for all ages including infants and pregnant women.",
              },
              {
                icon: Users,
                title: "Personalized Care Plans",
                description:
                  "Every patient receives an individualized treatment plan tailored to their specific needs, constitution, and health goals.",
              },
              {
                icon: Shield,
                title: "Long-term Wellness",
                description:
                  "Our goal isn't just to cure disease but to build your body's natural immunity and resilience for sustained health and vitality.",
              },
            ].map((approach, index) => {
              const Icon = approach.icon;
              return (
                <motion.div
                  key={approach.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6 space-y-4">
                      <div className="w-14 h-14 bg-healing-100 rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-healing-600" />
                      </div>
                      <h3 className="heading-4">{approach.title}</h3>
                      <p className="text-muted-foreground text-sm">
                        {approach.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Mission & Values */}
      <Section className="bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-healing-50 to-healing-100 border-healing-200 h-full">
                <CardContent className="pt-8 space-y-6">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-healing-600" />
                  </div>
                  <h2 className="heading-3">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower individuals and families with safe, effective, and natural 
                    healing solutions that restore balance, vitality, and wellness. We are 
                    committed to providing compassionate, evidence-based homoeopathic care 
                    that treats the whole person – body, mind, and spirit.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Through personalized treatment and patient education, we aim to be your 
                    trusted partner in achieving lasting health and preventing disease naturally.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-nature-50 to-nature-100 border-nature-200 h-full">
                <CardContent className="pt-8 space-y-6">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-healing-600" />
                  </div>
                  <h2 className="heading-3">Our Values</h2>
                  <ul className="space-y-3">
                    {[
                      "Compassion: Every patient is treated with empathy, respect, and understanding",
                      "Excellence: We maintain the highest standards of homoeopathic practice",
                      "Integrity: Honest, transparent communication in all aspects of care",
                      "Natural Healing: Belief in the body's innate ability to heal itself",
                      "Patient-Centered: Your health goals and wellbeing are our top priority",
                      "Continuous Learning: Staying updated with latest research and best practices",
                    ].map((value) => (
                      <li key={value} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-healing-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{value}</span>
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
