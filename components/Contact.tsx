import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { Mail, MapPin, Phone, Clock, ArrowRight, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-rds-background relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <span className="text-rds-accent font-semibold tracking-wider text-sm uppercase">{t('contact.label')}</span>
              <h2 className="text-4xl font-bold text-rds-primary mt-4 mb-6">{t('contact.title')}</h2>
              <p className="text-slate-600 mb-12">
                {t('contact.desc')}
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <Mail className="text-rds-accent w-6 h-6 mt-1" />
                  <div>
                    <p className="text-rds-primary font-medium">{t('contact.info.email')}</p>
                    <p className="text-slate-600">office@rdsolutions.rs</p>
                  </div>
                </div>
                {/*
                <div className="flex items-start gap-4">
                  <Phone className="text-rds-accent w-6 h-6 mt-1" />
                  <div>
                   <p className="text-rds-primary font-medium">{t('contact.info.phone')}</p>
                    <p className="text-slate-600">+46 (0) 70 123 45 67</p>
                  </div>
                </div>
                */}
                <div className="flex items-start gap-4">
                  <MapPin className="text-rds-accent w-6 h-6 mt-1" />
                  <div>
                    <p className="text-rds-primary font-medium">{t('contact.info.office')}</p>
                    <p className="text-slate-600">RD SOLUTIONS DOO BEOGRAD<br />MB: 21951447<br />PIB: 113971138<br />Hercegovačka 16, stan 705, 11102 Beograd(Savski Venac), Srbija</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-rds-accent w-6 h-6 mt-1" />
                  <div>
                    <p className="text-rds-primary font-medium">{t('contact.info.hours')}</p>
                    <p className="text-slate-600">Mon-Fri: 09:00 - 17:00 CET</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                <h4 className="text-rds-primary font-bold mb-4">{t('contact.next.title')}</h4>
                <ol className="space-y-3">
                  <li className="flex gap-3 text-sm text-slate-600">
                    <span className="bg-blue-50 text-rds-primary border border-blue-100 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
                    {t('contact.next.1')}
                  </li>
                  <li className="flex gap-3 text-sm text-slate-600">
                    <span className="bg-blue-50 text-rds-primary border border-blue-100 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
                    {t('contact.next.2')}
                  </li>
                  <li className="flex gap-3 text-sm text-slate-600">
                    <span className="bg-blue-50 text-rds-primary border border-blue-100 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
                    {t('contact.next.3')}
                  </li>
                </ol>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-rds-primary mb-2">{t('contact.success.title')}</h3>
                  <p className="text-slate-600">{t('contact.success.desc')}</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-rds-accent hover:text-rds-primary underline">
                    {t('contact.success.reset')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.name')} *</label>
                      <input 
                        required 
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        type="text" 
                        className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.company')}</label>
                      <input 
                        name="company"
                        value={formState.company}
                        onChange={handleChange}
                        type="text" 
                        className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.email')} *</label>
                      <input 
                        required 
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        type="email" 
                        className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.type')}</label>
                      <select 
                        name="projectType"
                        value={formState.projectType}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                      >
                        <option value="">{t('contact.form.type.select')}</option>
                        <option value="system">{t('contact.form.type.system')}</option>
                        <option value="web">{t('contact.form.type.web')}</option>
                        <option value="mobile">{t('contact.form.type.mobile')}</option>
                        <option value="iot">{t('contact.form.type.iot')}</option>
                        <option value="other">{t('contact.form.type.other')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.budget')}</label>
                    <select 
                        name="budget"
                        value={formState.budget}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                    >
                      <option value="">{t('contact.form.budget.select')}</option>
                      <option value="small">€10k - €30k</option>
                      <option value="medium">€30k - €80k</option>
                      <option value="large">€80k - €150k</option>
                      <option value="enterprise">€150k+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('contact.form.message')} *</label>
                    <textarea 
                      required 
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4} 
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-900 focus:outline-none focus:border-rds-accent focus:bg-white transition-all"
                    ></textarea>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-rds-primary text-white font-bold py-4 rounded hover:bg-rds-accent transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : t('contact.form.submit')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};