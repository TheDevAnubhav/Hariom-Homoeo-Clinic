"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Heart, 
  Sparkles, 
  PawPrint,
  Leaf,
  Target,
  User,
  Award,
  TrendingUp,
  Star,
  CheckCircle2,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { useLanguage } from "@/contexts/language-context";
import { translate } from "@/lib/translations";
import { 
  TREATMENT_AREAS, 
  WHY_CHOOSE_US, 
  TESTIMONIALS,
  SITE_CONFIG 
} from "@/constants/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Sparkles,
  PawPrint,
  Leaf,
  Target,
  User,
  Award,
  TrendingUp,
};

/**
 * Hero section with main CTA
 */
function HeroSection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-healing-50 via-white to-nature-50 pt-20">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block">
              <span className="bg-healing-100 text-healing-700 px-4 py-2 rounded-full text-sm font-medium">
                {t('home.hero.badge')}
              </span>
            </div>
            
            <h1 className="heading-1">
              {t('home.hero.title')}{" "}
              <span className="text-healing-600">{t('home.hero.titleHighlight')}</span>
            </h1>
            
            <p className="body-large text-muted-foreground max-w-xl">
              {t('home.hero.subtitle')}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/appointment">
                <Button size="xl" className="gap-2 group">
                  {t('home.hero.bookBtn')}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/treatments">
                <Button size="xl" variant="outline" className="gap-2">
                  {t('home.hero.treatmentsBtn')}
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-healing-600" />
                <span className="text-sm font-medium">{t('home.hero.natural')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-healing-600" />
                <span className="text-sm font-medium">{t('home.hero.noSideEffects')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-healing-600" />
                <span className="text-sm font-medium">{t('home.hero.personalized')}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[600px] rounded-3xl bg-gradient-to-br from-healing-200 to-healing-300 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-white/20 rounded-full blur-3xl" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Leaf className="w-48 h-48 text-white/30" />
              </div>
            </div>
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-10 -left-6 bg-white p-4 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-healing-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-healing-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">500+ Happy Patients</p>
                  <p className="text-xs text-muted-foreground">Women&apos;s Health</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-10 -right-6 bg-white p-4 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-healing-100 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-healing-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">98% Success Rate</p>
                  <p className="text-xs text-muted-foreground">Skin Treatment</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Introduction section
 */
function IntroSection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <Section className="bg-white">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2">
              {t('home.intro.title')} <span className="text-healing-600">{t('home.intro.titleHighlight')}</span>
            </h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="body-large text-muted-foreground"
          >
            {t('home.intro.description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-8 pt-8"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-healing-600 font-display">10+</div>
              <div className="text-sm text-muted-foreground mt-2">{t('home.intro.experience')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-healing-600 font-display">1000+</div>
              <div className="text-sm text-muted-foreground mt-2">{t('home.intro.patients')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-healing-600 font-display">95%</div>
              <div className="text-sm text-muted-foreground mt-2">{t('home.intro.success')}</div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Expertise areas section
 */
function ExpertiseSection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <Section className="bg-nature-50">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="heading-2">{t('home.expertise.title')}</h2>
          <p className="body-large text-muted-foreground max-w-2xl mx-auto">
            {t('home.expertise.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TREATMENT_AREAS.map((area, index) => {
            const Icon = iconMap[area.icon];
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div className="w-14 h-14 bg-healing-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-healing-600" />
                    </div>
                    <CardTitle>{t(`treatments.${area.id}`)}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{t(`treatments.${area.id}.desc`)}</p>
                    <div>
                      <p className="font-semibold text-sm mb-2">{t('home.expertise.wetreat')}</p>
                      <ul className="space-y-1">
                        {area.conditions.slice(0, 4).map((condition, idx) => (
                          <li key={condition} className="text-sm text-muted-foreground flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-healing-600 mt-0.5 flex-shrink-0" />
                            {area.conditionKeys?.[idx] ? t(area.conditionKeys[idx]) : condition}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link href="/treatments">
                      <Button variant="ghost" className="w-full gap-2 group/btn">
                        {t('home.expertise.learnmore')}
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/**
 * Why choose us section
 */
function WhyChooseUsSection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <Section className="bg-white">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="heading-2">{t('home.why.title')}</h2>
          <p className="body-large text-muted-foreground max-w-2xl mx-auto">
            {t('home.why.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((reason, index) => {
            const Icon = iconMap[reason.icon];
            const titleKey = `why.${reason.titleKey || reason.title.toLowerCase().replace(/\s+/g, '')}.title`;
            const descKey = `why.${reason.titleKey || reason.title.toLowerCase().replace(/\s+/g, '')}.desc`;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="h-full">
                  <CardContent className="pt-6 space-y-3">
                    <div className="w-12 h-12 bg-healing-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-healing-600" />
                    </div>
                    <h3 className="heading-4">{t(titleKey)}</h3>
                    <p className="text-muted-foreground text-sm">{t(descKey)}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/**
 * Testimonials section
 */
function TestimonialsSection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <Section className="bg-gradient-to-br from-healing-50 to-nature-50">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="heading-2">{t('home.testimonials.title')}</h2>
          <p className="body-large text-muted-foreground max-w-2xl mx-auto">
            {t('home.testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    &quot;{testimonial.content}&quot;
                  </p>
                  <div className="pt-2 border-t">
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.condition}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/**
 * CTA section
 */
function CTASection() {
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <Section className="bg-healing-600 text-white">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-2 text-white">
              {t('home.cta.title')}
            </h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="body-large text-healing-100"
          >
            {t('home.cta.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/appointment">
              <Button size="xl" variant="secondary" className="gap-2 group">
                {t('home.hero.bookBtn')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Button 
                size="xl" 
                variant="outline" 
                className="gap-2 bg-transparent text-white border-white hover:bg-white hover:text-healing-600"
              >
                <Phone className="w-5 h-5" />
                {t('nav.call')}
              </Button>
            </a>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Home page component
 */
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ExpertiseSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
