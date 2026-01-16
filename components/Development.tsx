import React from 'react';
import { Reveal } from './Reveal';
import { ServiceItem } from '../types';
import { Monitor, Globe, Smartphone, Cpu, Layers, Code2, Server, Database } from 'lucide-react';

export const Development: React.FC = () => {
  const services: (ServiceItem & { id: string, icon: any, tech: string[] })[] = [
    {
      id: "system",
      title: "System Development",
      icon: Layers,
      description: "We architect the invisible backbone of your business. Our focus is on high-throughput, fault-tolerant backend systems that handle millions of transactions securely. We build systems designed to survive infrastructure failures and scale horizontally.",
      deliverables: ["Microservices Architecture", "Enterprise Resource Planning (ERP)", "High-Availability APIs", "Event-Driven Systems"],
      bestFor: "Complex Operations & Scale",
      tech: ["Java/Spring Boot", "Go", ".NET Core", "Kafka", "PostgreSQL"]
    },
    {
      id: "web",
      title: "Web Development",
      icon: Globe,
      description: "We build modern, reactive web applications that feel like native desktop software. Focusing on performance (Core Web Vitals), accessibility (WCAG), and SEO, we deliver customer-facing portals and complex internal dashboards.",
      deliverables: ["SaaS Platforms", "Customer Portals", "Analytics Dashboards", "Progressive Web Apps (PWA)"],
      bestFor: "Customer-facing Products",
      tech: ["React / Next.js", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL"]
    },
    {
      id: "app",
      title: "App Development",
      icon: Smartphone,
      description: "Native and cross-platform mobile experiences without compromise. We implement offline-first architectures and secure local storage to ensure your workforce or customers can operate anywhere.",
      deliverables: ["iOS & Android Apps", "Offline-first Architectures", "Secure Biometric Auth", "Real-time Sync"],
      bestFor: "Mobile Workforce",
      tech: ["React Native", "Swift", "Kotlin", "SQLite", "Firebase"]
    },
    {
      id: "software",
      title: "Custom Software",
      icon: Monitor,
      description: "Tailored solutions for niche problems. Whether it's migrating a legacy monolith to the cloud or building a specific desktop tool for hardware control, we engineer specific solutions where off-the-shelf software fails.",
      deliverables: ["Desktop Applications", "Legacy Migration", "Automated Reporting Tools", "System Integration"],
      bestFor: "Specialized Tooling",
      tech: ["Electron", "Python", "Rust", "C++", "Docker"]
    },
    {
      id: "iot",
      title: "IoT Solutions",
      icon: Cpu,
      description: "Bridging the gap between physical hardware and the digital cloud. We collect, process, and visualize telemetry data from thousands of devices in real-time, enabling predictive maintenance and remote control.",
      deliverables: ["Device Telemetry", "Edge Computing Logic", "Real-time Alerting", "MQTT Broker Setup"],
      bestFor: "Industrial & Hardware Tech",
      tech: ["MQTT", "Azure IoT Hub", "AWS IoT", "Raspberry Pi", "InfluxDB"]
    },
  ];

  return (
    <section id="development" className="py-24 bg-rds-primary relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10" style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '24px 24px'
        }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Development Services</h2>
            <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
              We define development not just by the code we write, but by the problems we solve. 
              Our engineering teams are vertically integrated to handle the entire lifecycle of a digital product, 
              ensuring consistency from the database layer to the user interface.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 50}>
              <div className="group bg-white rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border-l-4 border-transparent hover:border-rds-accent">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="flex-shrink-0 p-4 bg-blue-50 rounded-lg text-rds-primary group-hover:bg-rds-accent group-hover:text-white transition-colors">
                    <service.icon size={32} />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-rds-primary">{service.title}</h3>
                        <span className="text-xs font-bold text-rds-primary bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mt-2 md:mt-0 w-fit">
                            {service.bestFor}
                        </span>
                    </div>
                    
                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">{service.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
                      <div>
                        <span className="flex items-center gap-2 text-xs uppercase text-slate-400 font-bold tracking-wider mb-3">
                            <Server size={14} /> Typical Deliverables
                        </span>
                        <ul className="space-y-2">
                          {service.deliverables.map((d, i) => (
                            <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-rds-accent"></span>
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="flex items-center gap-2 text-xs uppercase text-slate-400 font-bold tracking-wider mb-3">
                            <Code2 size={14} /> Core Technologies
                        </span>
                        <div className="flex flex-wrap gap-2">
                             {service.tech.map((t, i) => (
                                <span key={i} className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
                                    {t}
                                </span>
                             ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <div className="mt-16 border-t border-blue-800 pt-8">
            <div className="flex flex-wrap justify-between gap-6 items-center">
              <span className="text-sm font-mono text-blue-300 uppercase">Enterprise Standards</span>
              <div className="flex flex-wrap gap-6 text-sm font-medium text-blue-100">
                <span className="flex items-center gap-2"><div className="w-1 h-1 bg-rds-accent rounded-full"></div> Clean Architecture</span>
                <span className="flex items-center gap-2"><div className="w-1 h-1 bg-rds-accent rounded-full"></div> CI/CD Automation</span>
                <span className="flex items-center gap-2"><div className="w-1 h-1 bg-rds-accent rounded-full"></div> TDD/BDD Testing</span>
                <span className="flex items-center gap-2"><div className="w-1 h-1 bg-rds-accent rounded-full"></div> ISO 27001 Compliance</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};