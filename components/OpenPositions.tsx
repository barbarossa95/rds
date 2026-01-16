import React from 'react';
import { Reveal } from './Reveal';
import { MapPin, Clock, ArrowRight, Briefcase } from 'lucide-react';

export const OpenPositions: React.FC = () => {
  const positions = [
    {
      title: "Senior Back-end Engineer",
      location: "Belgrade / Remote",
      type: "Full-time",
      department: "Engineering",
      description: "Lead the design of high-scale distributed systems. Requires deep experience with Go, Kubernetes, and Event-Driven Architectures."
    },
    {
      title: "Frontend Tech Lead",
      location: "Remote (EU)",
      type: "Full-time",
      department: "Web",
      description: "Drive the technical vision for our client portals. Expert knowledge of React, TypeScript, and Micro-frontend patterns required."
    },
    {
      title: "DevOps Specialist",
      location: "Belgerade",
      type: "Full-time",
      department: "Operations",
      description: "Manage CI/CD pipelines and cloud infrastructure (AWS/Azure). Focus on automation, security, and observability."
    }
  ];

  return (
    <section id="careers" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
                <span className="text-rds-accent font-semibold tracking-wider text-sm uppercase">Join the team</span>
                <h2 className="text-4xl font-bold text-rds-primary mt-4">Open Positions</h2>
                <p className="text-slate-600 mt-4 text-lg">
                We are always looking for exceptional engineers who care about code quality and architectural integrity.
                </p>
            </div>
            <a href="mailto:careers@rds-engineering.eu" className="text-rds-primary font-bold hover:text-rds-accent flex items-center gap-2 group">
                View all roles <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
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
                    Apply Now
                </a>
              </div>
            </Reveal>
          ))}
          
          <Reveal delay={300}>
             <div className="bg-rds-background rounded-xl p-8 text-center border border-slate-200 mt-6">
                <Briefcase className="w-8 h-8 text-rds-accent mx-auto mb-3" />
                <h3 className="text-lg font-bold text-rds-primary">Don't see your role?</h3>
                <p className="text-slate-600 mb-4 max-w-xl mx-auto">
                    We are always open to spontaneous applications from talented engineers. Send your CV and portfolio to us.
                </p>
                <a href="mailto:careers@rds-engineering.eu" className="text-rds-accent font-semibold hover:text-rds-primary">
                    Email us at careers@rds-engineering.eu
                </a>
             </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};