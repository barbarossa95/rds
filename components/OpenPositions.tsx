import React from 'react';
import { Reveal } from './Reveal';
import { MapPin, Clock, ArrowRight, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const OpenPositions: React.FC = () => {
  const { t } = useLanguage();

  const positions = [
    {
      title: t('careers.role.backend'),
      location: t('careers.loc.belgrade'),
      type: t('careers.type.fulltime'),
      department: "Engineering",
      description: t('careers.role.backend.desc')
    },
    {
      title: t('careers.role.frontend'),
      location: t('careers.loc.eu'),
      type: t('careers.type.fulltime'),
      department: "Web",
      description: t('careers.role.frontend.desc')
    },
    {
      title: t('careers.role.devops'),
      location: t('careers.loc.belgrade'),
      type: t('careers.type.fulltime'),
      department: "Operations",
      description: t('careers.role.devops.desc')
    }
  ];

  return (
    <section id="careers" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
                <span className="text-rds-accent font-semibold tracking-wider text-sm uppercase">{t('careers.label')}</span>
                <h2 className="text-4xl font-bold text-rds-primary mt-4">{t('careers.title')}</h2>
                <p className="text-slate-600 mt-4 text-lg">
                {t('careers.desc')}
                </p>
            </div>
            <a href="mailto:careers@rds-engineering.eu" className="text-rds-primary font-bold hover:text-rds-accent flex items-center gap-2 group">
                {t('careers.view_all')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
            </a>
          </div>
        </Reveal>

        <div className="grid gap-6">
          {positions.map((job, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group bg-white border border-slate-200 rounded-xl p-8 hover:border-rds-accent hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
                <div className="space-y-2">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-rds-accent bg-blue-50 px-2 py-1 rounded">
                            {job.department}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-rds-primary">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><MapPin size={14}/> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={14}/> {job.type}</span>
                    </div>
                    <p className="text-slate-600 max-w-2xl mt-2">{job.description}</p>
                </div>
                
                <a 
                    href={`mailto:careers@rds-engineering.eu?subject=Application: ${job.title}`}
                    className="shrink-0 px-6 py-3 rounded-lg border border-slate-200 text-rds-primary font-semibold hover:bg-rds-primary hover:text-white transition-colors"
                >
                    {t('careers.apply')}
                </a>
              </div>
            </Reveal>
          ))}
          
          <Reveal delay={300}>
             <div className="bg-rds-background rounded-xl p-8 text-center border border-slate-200 mt-6">
                <Briefcase className="w-8 h-8 text-rds-accent mx-auto mb-3" />
                <h3 className="text-lg font-bold text-rds-primary">{t('careers.missing.title')}</h3>
                <p className="text-slate-600 mb-4 max-w-xl mx-auto">
                    {t('careers.missing.desc')}
                </p>
                <a href="mailto:careers@rds-engineering.eu" className="text-rds-accent font-semibold hover:text-rds-primary">
                    {t('careers.email_link')}
                </a>
             </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};