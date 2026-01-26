import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import logo from "../logo.svg?url";

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-rds-primary text-white py-12 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <img
            src={logo as unknown as string}
            alt="RDS Logo"
            className="h-8 w-auto object-contain brightness-0 invert"
          />
          <p className="text-sm text-blue-200 mt-4">
            © {new Date().getFullYear()} RDS. All rights reserved.
          </p>
        </div>

        <div className="flex gap-8">
          <a
            href="#about"
            className="text-sm text-blue-200 hover:text-white transition-colors"
          >
            {t("nav.about")}
          </a>
          <a
            href="#expertise"
            className="text-sm text-blue-200 hover:text-white transition-colors"
          >
            {t("nav.expertise")}
          </a>
          <a
            href="#development"
            className="text-sm text-blue-200 hover:text-white transition-colors"
          >
            {t("nav.development")}
          </a>
          <a
            href="#contact"
            className="text-sm text-blue-200 hover:text-white transition-colors"
          >
            {t("nav.contact")}
          </a>
        </div>

        <div className="flex gap-6">
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
