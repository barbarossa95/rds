import React, { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

import logo from "../logo.svg?url";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.expertise"), href: "#expertise" },
    { name: t("nav.development"), href: "#development" },
    { name: t("nav.careers"), href: "#careers" },
    // { name: t('nav.contact'), href: '#contact' },
  ];

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "sr" : "en");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-rds-surface/90 backdrop-blur-md border-slate-200 py-4 shadow-sm"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "#hero")}
          className="flex items-center transition-opacity hover:opacity-80"
        >
          <img
            src={logo as unknown as string}
            alt="RDS Logo"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-slate-600 hover:text-rds-primary transition-colors uppercase tracking-wide"
            >
              {link.name}
            </a>
          ))}

          <div className="h-6 w-px bg-slate-300 mx-2"></div>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-bold text-slate-600 hover:text-rds-primary transition-colors"
          >
            <Globe size={16} />
            {language.toUpperCase()}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="text-sm font-bold bg-rds-primary text-white px-6 py-2.5 rounded hover:bg-rds-accent transition-all duration-300"
          >
            {t("nav.contact")}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-bold text-rds-primary"
          >
            <Globe size={18} />
            {language.toUpperCase()}
          </button>
          <button
            className="text-rds-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-rds-surface border-b border-slate-200 overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100 shadow-xl"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-lg font-medium text-slate-600 hover:text-rds-primary"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "#contact")}
            className="text-lg font-bold text-rds-primary mt-2"
          >
            {t("nav.mobile.contact")} &rarr;
          </a>
        </div>
      </div>
    </nav>
  );
};
