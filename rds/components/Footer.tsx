import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-rds-primary text-white py-12 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <span className="text-2xl font-bold tracking-tighter">RDS</span>
          <p className="text-sm text-blue-200 mt-2">© {new Date().getFullYear()} RDS. All rights reserved.</p>
        </div>

        <div className="flex gap-8">
            {['About', 'Expertise', 'Development', 'Contact'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-blue-200 hover:text-white transition-colors">
                    {link}
                </a>
            ))}
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-blue-200 hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="text-blue-200 hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-blue-200 hover:text-white transition-colors"><Twitter size={20} /></a>
        </div>
      </div>
    </footer>
  );
};