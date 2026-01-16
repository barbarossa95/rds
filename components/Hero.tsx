import React from 'react';
import { ArrowDown, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../contexts/LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-rds-background">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/60 rounded-full blur-[100px] mix-blend-multiply filter animate-blob opacity-70 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute top-0 left-20 w-[600px] h-[600px] bg-indigo-100/60 rounded-full blur-[100px] mix-blend-multiply filter animate-blob animation-delay-2000 opacity-70 -translate-y-1/2 -translate-x-1/4" />
        <div className="absolute -bottom-32 left-20 w-[600px] h-[600px] bg-slate-200/60 rounded-full blur-[100px] mix-blend-multiply filter animate-blob animation-delay-4000 opacity-70 translate-y-1/3" />
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(#00348d 1px, transparent 1px), linear-gradient(90deg, #00348d 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <Reveal>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-rds-primary">
              {t('hero.title.prefix')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-rds-accent to-blue-600">{t('hero.title.highlight')}</span> {t('hero.title.suffix')}
            </h1>
          </Reveal>
          
          <Reveal delay={200}>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              {t('hero.subtitle')}
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollTo('#contact')}
                className="px-8 py-4 bg-rds-primary text-white font-bold rounded hover:bg-rds-accent transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {t('hero.cta.start')}
              </button>
              <button 
                onClick={() => scrollTo('#expertise')}
                className="px-8 py-4 border-2 border-rds-primary text-rds-primary font-medium rounded hover:bg-rds-primary hover:text-white transition-all"
              >
                {t('hero.cta.explore')}
              </button>
            </div>
          </Reveal>

          <Reveal delay={600}>
            <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-200">
              {[
                t('hero.check.delivery'),
                t('hero.check.scale'),
                t('hero.check.secure')
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-rds-accent" />
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Abstract Isometric Visual */}
        <Reveal delay={300}>
            <div className="relative hidden lg:block h-[600px] w-full perspective-1000">
                 {/* Isometric Tech Stack Illustration */}
                 <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl animate-pulse-slow">
                    <defs>
                        <linearGradient id="glassGradient" x1="0" y1="0" x2="1" y2="1">
                           <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                           <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.3" />
                        </linearGradient>
                        <linearGradient id="primaryGradient" x1="0" y1="0" x2="1" y2="0">
                           <stop offset="0%" stopColor="#00348d" />
                           <stop offset="100%" stopColor="#38bdf8" />
                        </linearGradient>
                    </defs>

                    {/* Bottom Layer - Infrastructure */}
                    <g transform="translate(0, 40)">
                         <path d="M100,280 L250,360 L400,280 L250,200 Z" fill="url(#glassGradient)" stroke="#94a3b8" strokeWidth="1" />
                         <path d="M100,280 L100,300 L250,380 L400,300 L400,280" fill="#cbd5e1" opacity="0.4" />
                         {/* Grid Details */}
                         <path d="M175,240 L325,320 M250,200 L250,360 M325,240 L175,320" stroke="#00348d" strokeWidth="0.5" strokeOpacity="0.1" />
                    </g>

                    {/* Middle Layer - Data/Processing */}
                    <g transform="translate(0, 0)">
                        <path d="M100,240 L250,320 L400,240 L250,160 Z" fill="url(#glassGradient)" stroke="#94a3b8" strokeWidth="1" transform="translate(0, -60)" />
                        {/* Nodes */}
                        <circle cx="250" cy="180" r="12" fill="#00348d" className="animate-pulse" />
                        <circle cx="200" cy="205" r="6" fill="#38bdf8" opacity="0.8" />
                        <circle cx="300" cy="155" r="6" fill="#38bdf8" opacity="0.8" />
                        {/* Connecting Lines */}
                        <path d="M200,205 L250,180 L300,155" stroke="#00348d" strokeWidth="1" />
                    </g>

                    {/* Top Layer - Application */}
                    <g transform="translate(0, -40)">
                         <path d="M100,200 L250,280 L400,200 L250,120 Z" fill="url(#glassGradient)" stroke="#38bdf8" strokeWidth="2" transform="translate(0, -120)" />
                         {/* UI Elements Mockup */}
                         <path d="M200,60 L280,100 L320,80 L240,40 Z" fill="#38bdf8" opacity="0.9" transform="translate(10, 20)" />
                         <path d="M180,90 L220,110 L240,100" stroke="#00348d" strokeWidth="2" fill="none" />
                    </g>

                    {/* Vertical Integration Lines */}
                    <path d="M250,360 L250,300" stroke="#00348d" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
                    <path d="M250,200 L250,140" stroke="#00348d" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" transform="translate(0, -20)" />

                    {/* Floating Cards */}
                    <g transform="translate(320, 100)">
                        <rect width="100" height="60" rx="4" fill="white" stroke="#e2e8f0" strokeWidth="1" className="drop-shadow-lg" />
                        <rect x="10" y="10" width="40" height="6" rx="2" fill="#cbd5e1" />
                        <rect x="10" y="24" width="80" height="4" rx="2" fill="#f1f5f9" />
                        <rect x="10" y="32" width="60" height="4" rx="2" fill="#f1f5f9" />
                        <circle cx="85" cy="45" r="8" fill="#ecfccb" />
                        <path d="M81,45 L84,48 L89,42" stroke="#65a30d" strokeWidth="1.5" fill="none" />
                    </g>
                 </svg>
            </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-rds-primary/50">
        <ArrowDown className="w-6 h-6" />
      </div>
    </section>
  );
};