import React from 'react';
import { Reveal } from './Reveal';
import { Layout, Server, Cloud, Database, Lock, TestTube } from 'lucide-react';
import { ExpertiseItem } from '../types';

export const Expertise: React.FC = () => {
  const items: ExpertiseItem[] = [
    { title: "Solution Architecture", description: "Designing scalable, resilient system blueprints aligned with business goals.", icon: <Server className="w-6 h-6"/> },
    { title: "UI/UX Design", description: "User-centric interfaces backed by solid design systems and research.", icon: <Layout className="w-6 h-6"/> },
    { title: "Cloud & DevOps", description: "Infrastructure as Code, CI/CD pipelines, and cloud-native strategies.", icon: <Cloud className="w-6 h-6"/> },
    { title: "Data & Integrations", description: "Seamless API ecosystems and high-throughput data processing.", icon: <Database className="w-6 h-6"/> },
    { title: "Cybersecurity", description: "Securing applications from code to cloud with industry standards.", icon: <Lock className="w-6 h-6"/> },
    { title: "QA & Automation", description: "Comprehensive testing strategies to ensure defect-free releases.", icon: <TestTube className="w-6 h-6"/> },
  ];

  return (
    <section id="expertise" className="py-24 bg-rds-background border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-rds-accent font-semibold tracking-wider text-sm uppercase">Capabilities</span>
            <h2 className="text-4xl font-bold text-rds-primary mt-4 mb-6">Technical Expertise</h2>
            <p className="text-slate-600">
              We bring a comprehensive toolkit to every engagement, ensuring no part of your stack is left to chance.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group p-8 rounded-xl bg-rds-surface border border-slate-200 hover:border-rds-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5 h-full flex flex-col relative">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-rds-primary mb-6 group-hover:bg-rds-accent group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-rds-primary mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4 flex-grow">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};