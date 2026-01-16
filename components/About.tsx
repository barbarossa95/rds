import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { Terminal, Shield, Workflow, Target, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useLanguage();

  const steps = [
    { 
      title: t('about.phases.discover.title'), 
      description: t('about.phases.discover.desc'),
      detail: t('about.phases.discover.detail')
    },
    { 
      title: t('about.phases.design.title'), 
      description: t('about.phases.design.desc'),
      detail: t('about.phases.design.detail')
    },
    { 
      title: t('about.phases.build.title'), 
      description: t('about.phases.build.desc'),
      detail: t('about.phases.build.detail')
    },
    { 
      title: t('about.phases.validate.title'), 
      description: t('about.phases.validate.desc'),
      detail: t('about.phases.validate.detail')
    },
    { 
      title: t('about.phases.launch.title'), 
      description: t('about.phases.launch.desc'),
      detail: t('about.phases.launch.detail')
    },
    { 
      title: t('about.phases.support.title'), 
      description: t('about.phases.support.desc'),
      detail: t('about.phases.support.detail')
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side: Content Display */}
            <div className="space-y-8 lg:sticky lg:top-32 transition-all duration-300">
              <h2 className="text-4xl font-bold text-rds-primary">
                {t('about.heading')}<br/>
                <span className="text-slate-400">{t('about.subheading')}</span>
              </h2>
              <div className="h-1 w-20 bg-rds-accent"></div>
              
              <div className="min-h-[200px]">
                <h3 className="text-2xl font-bold text-rds-primary mb-4 flex items-center gap-2">
                  <span className="text-rds-accent">0{activeStep + 1}.</span> {steps[activeStep].title}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed animate-fade-in-up">
                  {steps[activeStep].description}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100">
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">{t('about.key_activities')}</p>
                    <p className="text-rds-primary font-medium">{steps[activeStep].detail}</p>
                </div>
              </div>
              
              <ul className="space-y-4 pt-8 border-t border-slate-100">
                {[
                  { icon: <Target className="w-5 h-5 text-rds-accent"/>, text: t('about.list.product') },
                  { icon: <Workflow className="w-5 h-5 text-rds-accent"/>, text: t('about.list.governance') },
                  { icon: <Shield className="w-5 h-5 text-rds-accent"/>, text: t('about.list.security') },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    {item.icon}
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Side: Interactive Steps */}
            <div className="bg-rds-background border border-slate-200 p-8 rounded-2xl relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-rds-primary">
                <Workflow size={120} />
              </div>
              <h3 className="text-xl font-bold text-rds-primary mb-2">{t('about.work.title')}</h3>
              <p className="text-sm text-slate-500 mb-8">{t('about.work.subtitle')}</p>
              
              <div className="space-y-6 relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-200">
                {steps.map((step, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveStep(index)}
                    className="relative flex items-center gap-6 pl-12 group w-full text-left focus:outline-none"
                  >
                    <div className={`absolute left-3 w-4 h-4 rounded-full border-2 transition-all duration-300 z-10 ${
                      index === activeStep 
                      ? 'bg-rds-accent border-rds-accent scale-125 shadow-[0_0_10px_rgba(0,52,141,0.3)] ring-4 ring-blue-50' 
                      : 'bg-white border-slate-300 group-hover:border-rds-accent'
                    }`} />
                    
                    <div className={`flex-grow p-4 rounded-lg border transition-all duration-300 ${
                        index === activeStep
                        ? 'bg-white border-rds-accent/30 shadow-md translate-x-2'
                        : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                    }`}>
                        <div className="flex justify-between items-center">
                            <span className={`text-xs uppercase tracking-wider font-semibold transition-colors ${
                                index === activeStep ? 'text-rds-accent' : 'text-slate-400'
                            }`}>{t('about.phase_prefix')} 0{index + 1}</span>
                            {index === activeStep && <ChevronRight size={16} className="text-rds-accent" />}
                        </div>
                        <p className={`text-lg font-medium transition-colors ${
                            index === activeStep ? 'text-rds-primary' : 'text-slate-500 group-hover:text-rds-primary'
                        }`}>
                            {step.title}
                        </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};