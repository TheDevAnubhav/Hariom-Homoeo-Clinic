"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { NAV_LINKS, SITE_CONFIG } from "@/constants/data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import { translate } from "@/lib/translations";

/**
 * Header component with responsive navigation
 */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = (key: string) => translate(language, key);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white"
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-healing-500 to-healing-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none">
                {SITE_CONFIG.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {SITE_CONFIG.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const key = link.href === '/' ? 'home' : link.href.substring(1);
              return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors relative",
                  pathname === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary hover:bg-accent"
                )}
              >
                {t(`nav.${key}`)}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageSwitcher />
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Button variant="outline" size="sm" className="gap-2">
                <Phone className="w-4 h-4" />
                {t('nav.call')}
              </Button>
            </a>
            <Link href="/appointment">
              <Button size="sm">{t('nav.appointment')}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-accent rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <Container>
              <nav className="py-4 space-y-1">
                {NAV_LINKS.map((link) => {
                  const key = link.href === '/' ? 'home' : link.href.substring(1);
                  return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 rounded-md text-sm font-medium transition-colors",
                      pathname === link.href
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent"
                    )}
                  >
                    {t(`nav.${key}`)}
                  </Link>
                  );
                })}
                <div className="pt-4 space-y-2">
                  <div className="px-4 pb-2">
                    <LanguageSwitcher />
                  </div>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="block">
                    <Button variant="outline" className="w-full gap-2">
                      <Phone className="w-4 h-4" />
                      {t('nav.call')}
                    </Button>
                  </a>
                  <Link href="/appointment" className="block">
                    <Button className="w-full">{t('nav.appointment')}</Button>
                  </Link>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
