import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { Terminal, Shield, Workflow, Target, ChevronRight } from 'lucide-react';

export const About: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { 
      title: "Discover", 
      description: "We don't just take orders; we investigate the problem. Our engineering leads conduct deep-dive workshops to understand your legacy infrastructure, business goals, and technical constraints before writing a single line of code.",
      detail: "Stakeholder Interviews • Technical Audits • Feasibility Studies"
    },
    { 
      title: "Design", 
      description: "Architecture is our blueprint. We design high-availability systems with a focus on modularity and security. You receive detailed technical specifications, database schemas, and API contracts for approval.",
      detail: "System Architecture • Database Modeling • API Design"
    },
    { 
      title: "Build", 
      description: "We develop in rapid, transparent two-week sprints. Our code is strictly typed, heavily tested, and documented. You have full visibility into the codebase and progress via our CI/CD pipelines.",
      detail: "Clean Code • CI/CD Integration • Bi-weekly Sprints"
    },
    { 
      title: "Validate", 
      description: "Quality is not an afterthought. We employ automated regression testing, load testing for peak traffic, and rigorous security scanning to ensure the system is bulletproof before launch.",
      detail: "Automated Testing • Security Audits • Load Testing"
    },
    { 
      title: "Launch", 
      description: "We execute zero-downtime deployments. Our launch protocols include blue-green deployment strategies and real-time monitoring to ensure immediate stability and performance.",
      detail: "Blue-Green Deployment • Infrastructure setup • Analytics"
    },
    { 
      title: "Support", 
      description: "Software requires care. We offer tiered SLAs for ongoing maintenance, security patching, and scaling support, ensuring your platform evolves with your business.",
      detail: "24/7 Monitoring • SLA Support • Iterative Updates"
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
                Systems Engineering.<br/>
                <span className="text-slate-400">Refined for the modern web.</span>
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
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Key Activities</p>
                    <p className="text-rds-primary font-medium">{steps[activeStep].detail}</p>
                </div>
              </div>
              
              <ul className="space-y-4 pt-8 border-t border-slate-100">
                {[
                  { icon: <Target className="w-5 h-5 text-rds-accent"/>, text: "Product thinking + engineering rigor" },
                  { icon: <Workflow className="w-5 h-5 text-rds-accent"/>, text: "Delivery governance & transparency" },
                  { icon: <Shield className="w-5 h-5 text-rds-accent"/>, text: "Security and performance-first" },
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
              <h3 className="text-xl font-bold text-rds-primary mb-2">How we work</h3>
              <p className="text-sm text-slate-500 mb-8">Select a phase to learn more</p>
              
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
                            }`}>Phase 0{index + 1}</span>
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