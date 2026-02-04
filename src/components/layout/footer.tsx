"use client";

import * as React from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter,
  Heart 
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { useLanguage } from "@/contexts/language-context";
import { translate } from "@/lib/translations";
import { NAV_LINKS, SITE_CONFIG, CONTACT_INFO } from "@/constants/data";

/**
 * Footer component with contact info and navigation
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  return (
    <footer className="bg-nature-900 text-white">
      {/* Main Footer */}
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-healing-500 to-healing-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-none">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-xs text-nature-300">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </div>
            <p className="text-nature-200 text-sm leading-relaxed">
              {t('footer.about')}
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-nature-800 hover:bg-healing-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-nature-800 hover:bg-healing-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-nature-800 hover:bg-healing-600 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-nature-200 hover:text-healing-400 transition-colors text-sm"
                  >
                    {t(`nav.${link.label.toLowerCase().replace(' ', '')}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              {t('footer.treatments')}
            </h3>
            <ul className="space-y-2 text-nature-200 text-sm">
              <li>Women&apos;s Health</li>
              <li>PCOS Management</li>
              <li>Skin & Hair Care</li>
              <li>Veterinary Care</li>
              <li>Chronic Conditions</li>
              <li>Wellness Programs</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-nature-200 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-healing-400" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-nature-200 text-sm">
                <Phone className="w-5 h-5 flex-shrink-0 text-healing-400" />
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="hover:text-healing-400 transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-nature-200 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0 text-healing-400" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-healing-400 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-nature-800">
        <Container>
          <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-nature-300">
            <p>
              © {currentYear} {SITE_CONFIG.name}. {t('footer.rights')}
            </p>
            <p className="flex items-center gap-1">
              {t('footer.made')} <Heart className="w-4 h-4 text-red-500 fill-current" />{" "}
              {t('footer.healing')}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
