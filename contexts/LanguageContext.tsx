import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'sr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navbar
    'nav.about': 'About',
    'nav.expertise': 'Expertise',
    'nav.development': 'Development',
    'nav.careers': 'Careers',
    'nav.contact': "Let's Talk",
    'nav.mobile.contact': "Let's Talk",

    // Hero
    'hero.title.prefix': 'Engineering software that',
    'hero.title.highlight': 'scales',
    'hero.title.suffix': 'with your mission.',
    'hero.subtitle': 'RDS designs and builds systems, web platforms, mobile apps, and IoT solutions—delivered with strong governance and measurable outcomes.',
    'hero.cta.start': 'Start a Project',
    'hero.cta.explore': 'Explore Expertise',
    'hero.check.delivery': 'End-to-end delivery',
    'hero.check.scale': 'Scalable architectures',
    'hero.check.secure': 'Secure by design',

    // About
    'about.heading': 'Systems Engineering.',
    'about.subheading': 'Refined for the modern web.',
    'about.phases.discover.title': 'Discover',
    'about.phases.discover.desc': "We don't just take orders; we investigate the problem. Our engineering leads conduct deep-dive workshops to understand your legacy infrastructure, business goals, and technical constraints.",
    'about.phases.discover.detail': 'Stakeholder Interviews • Technical Audits • Feasibility Studies',
    'about.phases.design.title': 'Design',
    'about.phases.design.desc': 'Architecture is our blueprint. We design high-availability systems with a focus on modularity and security. You receive detailed technical specifications.',
    'about.phases.design.detail': 'System Architecture • Database Modeling • API Design',
    'about.phases.build.title': 'Build',
    'about.phases.build.desc': 'We develop in rapid, transparent two-week sprints. Our code is strictly typed, heavily tested, and documented. You have full visibility into the codebase.',
    'about.phases.build.detail': 'Clean Code • CI/CD Integration • Bi-weekly Sprints',
    'about.phases.validate.title': 'Validate',
    'about.phases.validate.desc': 'Quality is not an afterthought. We employ automated regression testing, load testing for peak traffic, and rigorous security scanning.',
    'about.phases.validate.detail': 'Automated Testing • Security Audits • Load Testing',
    'about.phases.launch.title': 'Launch',
    'about.phases.launch.desc': 'We execute zero-downtime deployments. Our launch protocols include blue-green deployment strategies and real-time monitoring.',
    'about.phases.launch.detail': 'Blue-Green Deployment • Infrastructure setup • Analytics',
    'about.phases.support.title': 'Support',
    'about.phases.support.desc': 'Software requires care. We offer tiered SLAs for ongoing maintenance, security patching, and scaling support.',
    'about.phases.support.detail': '24/7 Monitoring • SLA Support • Iterative Updates',
    'about.key_activities': 'Key Activities',
    'about.list.product': 'Product thinking + engineering rigor',
    'about.list.governance': 'Delivery governance & transparency',
    'about.list.security': 'Security and performance-first',
    'about.work.title': 'How we work',
    'about.work.subtitle': 'Select a phase to learn more',
    'about.phase_prefix': 'Phase',

    // Expertise
    'expertise.label': 'Capabilities',
    'expertise.title': 'Technical Expertise',
    'expertise.subtitle': 'We bring a comprehensive toolkit to every engagement, ensuring no part of your stack is left to chance.',
    'expertise.arch.title': 'Solution Architecture',
    'expertise.arch.desc': 'Designing scalable, resilient system blueprints aligned with business goals.',
    'expertise.ui.title': 'UI/UX Design',
    'expertise.ui.desc': 'User-centric interfaces backed by solid design systems and research.',
    'expertise.cloud.title': 'Cloud & DevOps',
    'expertise.cloud.desc': 'Infrastructure as Code, CI/CD pipelines, and cloud-native strategies.',
    'expertise.data.title': 'Data & Integrations',
    'expertise.data.desc': 'Seamless API ecosystems and high-throughput data processing.',
    'expertise.sec.title': 'Cybersecurity',
    'expertise.sec.desc': 'Securing applications from code to cloud with industry standards.',
    'expertise.qa.title': 'QA & Automation',
    'expertise.qa.desc': 'Comprehensive testing strategies to ensure defect-free releases.',

    // Development
    'dev.title': 'Development Services',
    'dev.desc': 'We define development not just by the code we write, but by the problems we solve. Our engineering teams are vertically integrated to handle the entire lifecycle of a digital product.',
    'dev.standards': 'Enterprise Standards',
    'dev.deliverables': 'Typical Deliverables',
    'dev.tech': 'Core Technologies',
    'dev.clean_arch': 'Clean Architecture',
    'dev.cicd': 'CI/CD Automation',
    'dev.tdd': 'TDD/BDD Testing',
    'dev.iso': 'ISO 27001 Compliance',
    'dev.system.title': 'System Development',
    'dev.system.desc': 'We architect the invisible backbone of your business. Our focus is on high-throughput, fault-tolerant backend systems that handle millions of transactions securely.',
    'dev.system.best': 'Complex Operations & Scale',
    'dev.web.title': 'Web Development',
    'dev.web.desc': 'We build modern, reactive web applications that feel like native desktop software. Focusing on performance, accessibility, and SEO.',
    'dev.web.best': 'Customer-facing Products',
    'dev.app.title': 'App Development',
    'dev.app.desc': 'Native and cross-platform mobile experiences without compromise. We implement offline-first architectures and secure local storage.',
    'dev.app.best': 'Mobile Workforce',
    'dev.soft.title': 'Custom Software',
    'dev.soft.desc': 'Tailored solutions for niche problems. Whether it\'s migrating a legacy monolith to the cloud or building a specific desktop tool.',
    'dev.soft.best': 'Specialized Tooling',
    'dev.iot.title': 'IoT Solutions',
    'dev.iot.desc': 'Bridging the gap between physical hardware and the digital cloud. We collect, process, and visualize telemetry data in real-time.',
    'dev.iot.best': 'Industrial & Hardware Tech',

    // Open Positions
    'careers.label': 'Join the team',
    'careers.title': 'Open Positions',
    'careers.desc': 'We are always looking for exceptional engineers who care about code quality and architectural integrity.',
    'careers.view_all': 'View all roles',
    'careers.apply': 'Apply Now',
    'careers.missing.title': "Don't see your role?",
    'careers.missing.desc': 'We are always open to spontaneous applications from talented engineers. Send your CV and portfolio to us.',
    'careers.email_link': 'Email us at careers@rds-engineering.eu',
    'careers.role.backend': 'Senior Back-end Engineer',
    'careers.role.backend.desc': 'Lead the design of high-scale distributed systems. Requires deep experience with Go, Kubernetes, and Event-Driven Architectures.',
    'careers.role.frontend': 'Frontend Tech Lead',
    'careers.role.frontend.desc': 'Drive the technical vision for our client portals. Expert knowledge of React, TypeScript, and Micro-frontend patterns required.',
    'careers.role.devops': 'DevOps Specialist',
    'careers.role.devops.desc': 'Manage CI/CD pipelines and cloud infrastructure (AWS/Azure). Focus on automation, security, and observability.',
    'careers.loc.remote': 'Remote',
    'careers.loc.belgrade': 'Belgrade',
    'careers.loc.eu': 'Remote (EU)',
    'careers.type.fulltime': 'Full-time',

    // Contact
    'contact.label': 'Get in touch',
    'contact.title': "Let's discuss your engineering needs.",
    'contact.desc': 'Ready to build something robust? Fill out the form, and our engineering lead will review your requirements.',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.info.office': 'Office',
    'contact.info.hours': 'Hours',
    'contact.next.title': 'What happens next?',
    'contact.next.1': 'We respond within 1-2 business days.',
    'contact.next.2': 'Short discovery call to align on goals.',
    'contact.next.3': 'We deliver a proposal and technical roadmap.',
    'contact.form.name': 'Full Name',
    'contact.form.company': 'Company',
    'contact.form.email': 'Email',
    'contact.form.type': 'Project Type',
    'contact.form.type.select': 'Select type...',
    'contact.form.type.system': 'System Development',
    'contact.form.type.web': 'Web Application',
    'contact.form.type.mobile': 'Mobile App',
    'contact.form.type.iot': 'IoT Solution',
    'contact.form.type.other': 'Other',
    'contact.form.budget': 'Budget Range',
    'contact.form.budget.select': 'Select range...',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Request',
    'contact.success.title': 'Message Sent',
    'contact.success.desc': 'Thank you for contacting RDS. We will be in touch shortly.',
    'contact.success.reset': 'Send another message',

    // Chat
    'chat.welcome': 'Hello. I am the RDS Virtual Assistant. How can I help you with our services today?',
    'chat.placeholder': 'Ask about our services...',
    'chat.header': 'RDS Assistant',
    'chat.online': 'Online',
  },
  sr: {
    // Navbar
    'nav.about': 'O nama',
    'nav.expertise': 'Ekspertiza',
    'nav.development': 'Razvoj',
    'nav.careers': 'Karijera',
    'nav.contact': 'Kontaktirajte nas',
    'nav.mobile.contact': 'Kontakt',

    // Hero
    'hero.title.prefix': 'Softverski inženjering koji',
    'hero.title.highlight': 'raste',
    'hero.title.suffix': 'sa vašom misijom.',
    'hero.subtitle': 'RDS dizajnira i gradi sisteme, web platforme, mobilne aplikacije i IoT rešenja—isporučena uz snažno upravljanje i merljive rezultate.',
    'hero.cta.start': 'Započni Projekat',
    'hero.cta.explore': 'Istraži Ekspertizu',
    'hero.check.delivery': 'End-to-end isporuka',
    'hero.check.scale': 'Skalabilne arhitekture',
    'hero.check.secure': 'Bezbednost po dizajnu',

    // About
    'about.heading': 'Sistemski Inženjering.',
    'about.subheading': 'Rafiniran za moderni web.',
    'about.phases.discover.title': 'Analiza',
    'about.phases.discover.desc': 'Mi ne primamo samo porudžbine; istražujemo problem. Naši vodeći inženjeri vode radionice kako bi razumeli vašu infrastrukturu, poslovne ciljeve i tehnička ograničenja.',
    'about.phases.discover.detail': 'Intervjui sa klijentima • Tehničke revizije • Studije izvodljivosti',
    'about.phases.design.title': 'Dizajn',
    'about.phases.design.desc': 'Arhitektura je naš nacrt. Dizajniramo sisteme visoke dostupnosti sa fokusom na modularnost i bezbednost. Dobijate detaljne tehničke specifikacije.',
    'about.phases.design.detail': 'Arhitektura sistema • Modeliranje baze • API Dizajn',
    'about.phases.build.title': 'Izrada',
    'about.phases.build.desc': 'Razvijamo u brzim, transparentnim dvonedeljnim sprintovima. Naš kod je strogo tipiziran, testiran i dokumentovan. Imate potpun uvid u kod.',
    'about.phases.build.detail': 'Čist kod • CI/CD Integracija • Dvonedeljni sprintovi',
    'about.phases.validate.title': 'Validacija',
    'about.phases.validate.desc': 'Kvalitet nije naknadna misao. Koristimo automatizovano regresiono testiranje, testiranje opterećenja i rigorozno bezbednosno skeniranje.',
    'about.phases.validate.detail': 'Automatizovano testiranje • Bezbednosne revizije • Load Testing',
    'about.phases.launch.title': 'Lansiranje',
    'about.phases.launch.desc': 'Izvršavamo deploy bez zastoja. Naši protokoli uključuju blue-green strategije i praćenje u realnom vremenu.',
    'about.phases.launch.detail': 'Blue-Green Deployment • Podešavanje infrastrukture • Analitika',
    'about.phases.support.title': 'Podrška',
    'about.phases.support.desc': 'Softver zahteva brigu. Nudimo različite nivoe SLA za održavanje, bezbednosna ažuriranja i podršku pri skaliranju.',
    'about.phases.support.detail': '24/7 Monitoring • SLA Podrška • Iterativna ažuriranja',
    'about.key_activities': 'Ključne aktivnosti',
    'about.list.product': 'Produktno razmišljanje + inženjerska strogost',
    'about.list.governance': 'Upravljanje isporukom i transparentnost',
    'about.list.security': 'Bezbednost i performanse na prvom mestu',
    'about.work.title': 'Kako radimo',
    'about.work.subtitle': 'Izaberite fazu za više detalja',
    'about.phase_prefix': 'Faza',

    // Expertise
    'expertise.label': 'Sposobnosti',
    'expertise.title': 'Tehnička Ekspertiza',
    'expertise.subtitle': 'Donosimo sveobuhvatan set alata u svaki angažman, osiguravajući da nijedan deo vašeg stack-a nije prepušten slučaju.',
    'expertise.arch.title': 'Arhitektura Rešenja',
    'expertise.arch.desc': 'Dizajniranje skalabilnih, otpornih sistemskih nacrta usklađenih sa poslovnim ciljevima.',
    'expertise.ui.title': 'UI/UX Dizajn',
    'expertise.ui.desc': 'Interfejsi usmereni na korisnika podržani solidnim sistemima dizajna i istraživanjem.',
    'expertise.cloud.title': 'Cloud & DevOps',
    'expertise.cloud.desc': 'Infrastructure as Code, CI/CD pipeline-ovi i cloud-native strategije.',
    'expertise.data.title': 'Podaci i Integracije',
    'expertise.data.desc': 'Besprekorni API ekosistemi i obrada podataka visokog protoka.',
    'expertise.sec.title': 'Sajber bezbednost',
    'expertise.sec.desc': 'Obezbeđivanje aplikacija od koda do cloud-a prema industrijskim standardima.',
    'expertise.qa.title': 'QA i Automatizacija',
    'expertise.qa.desc': 'Sveobuhvatne strategije testiranja kako bi se osigurala izdanja bez grešaka.',

    // Development
    'dev.title': 'Usluge Razvoja',
    'dev.desc': 'Razvoj ne definišemo samo kodom koji pišemo, već problemima koje rešavamo. Naši inženjerski timovi su vertikalno integrisani da rukuju celim životnim ciklusom digitalnog proizvoda.',
    'dev.standards': 'Enterprise Standardi',
    'dev.deliverables': 'Tipični Rezultati',
    'dev.tech': 'Ključne Tehnologije',
    'dev.clean_arch': 'Čista Arhitektura',
    'dev.cicd': 'CI/CD Automatizacija',
    'dev.tdd': 'TDD/BDD Testiranje',
    'dev.iso': 'ISO 27001 Usklađenost',
    'dev.system.title': 'Razvoj Sistema',
    'dev.system.desc': 'Mi projektujemo nevidljivu kičmu vašeg poslovanja. Fokus nam je na backend sistemima visokog protoka koji bezbedno obrađuju milione transakcija.',
    'dev.system.best': 'Složene operacije i skaliranje',
    'dev.web.title': 'Web Razvoj',
    'dev.web.desc': 'Gradimo moderne, reaktivne web aplikacije koje se osećaju kao native desktop softver. Fokus na performanse, pristupačnost i SEO.',
    'dev.web.best': 'Proizvodi za korisnike',
    'dev.app.title': 'Razvoj Aplikacija',
    'dev.app.desc': 'Native i cross-platform mobilna iskustva bez kompromisa. Implementiramo offline-first arhitekture i bezbedno lokalno skladištenje.',
    'dev.app.best': 'Mobilna radna snaga',
    'dev.soft.title': 'Namenski Softver',
    'dev.soft.desc': 'Krojenja rešenja za specifične probleme. Bilo da je u pitanju migracija nasleđenog monolita na cloud ili izrada specifičnog desktop alata.',
    'dev.soft.best': 'Specijalizovani alati',
    'dev.iot.title': 'IoT Rešenja',
    'dev.iot.desc': 'Premošćavanje jaza između fizičkog hardvera i digitalnog cloud-a. Prikupljamo, obrađujemo i vizualizujemo telemetrijske podatke u realnom vremenu.',
    'dev.iot.best': 'Industrijska & Hardware tehnologija',

    // Open Positions
    'careers.label': 'Pridruži se timu',
    'careers.title': 'Otvorene Pozicije',
    'careers.desc': 'Uvek tražimo izuzetne inženjere kojima je stalo do kvaliteta koda i arhitektonskog integriteta.',
    'careers.view_all': 'Sve pozicije',
    'careers.apply': 'Prijavi se',
    'careers.missing.title': 'Ne vidite vašu ulogu?',
    'careers.missing.desc': 'Uvek smo otvoreni za spontane prijave talentovanih inženjera. Pošaljite nam vaš CV i portfolio.',
    'careers.email_link': 'Pišite nam na careers@rds-engineering.eu',
    'careers.role.backend': 'Senior Back-end Inženjer',
    'careers.role.backend.desc': 'Vodite dizajn distribuiranih sistema visokog skaliranja. Zahteva duboko iskustvo sa Go, Kubernetes i Event-Driven Arhitekturama.',
    'careers.role.frontend': 'Frontend Tech Lead',
    'careers.role.frontend.desc': 'Vodite tehničku viziju za naše klijentske portale. Potrebno ekspertsko znanje React-a, TypeScript-a i Micro-frontend obrazaca.',
    'careers.role.devops': 'DevOps Specijalista',
    'careers.role.devops.desc': 'Upravljanje CI/CD pipeline-ovima i cloud infrastrukturom (AWS/Azure). Fokus na automatizaciju, bezbednost i observabilnost.',
    'careers.loc.remote': 'Remote',
    'careers.loc.belgrade': 'Beograd',
    'careers.loc.eu': 'Remote (EU)',
    'careers.type.fulltime': 'Puno radno vreme',

    // Contact
    'contact.label': 'Kontakt',
    'contact.title': 'Razgovarajmo o vašim inženjerskim potrebama.',
    'contact.desc': 'Spremni da gradite nešto robusno? Popunite formu i naš glavni inženjer će pregledati vaše zahteve.',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Telefon',
    'contact.info.office': 'Kancelarija',
    'contact.info.hours': 'Radno vreme',
    'contact.next.title': 'Šta se dešava dalje?',
    'contact.next.1': 'Odgovaramo u roku od 1-2 radna dana.',
    'contact.next.2': 'Kratak poziv za usklađivanje ciljeva.',
    'contact.next.3': 'Dostavljamo predlog i tehničku mapu puta.',
    'contact.form.name': 'Ime i Prezime',
    'contact.form.company': 'Kompanija',
    'contact.form.email': 'Email',
    'contact.form.type': 'Tip Projekta',
    'contact.form.type.select': 'Izaberite tip...',
    'contact.form.type.system': 'Razvoj Sistema',
    'contact.form.type.web': 'Web Aplikacija',
    'contact.form.type.mobile': 'Mobilna Aplikacija',
    'contact.form.type.iot': 'IoT Rešenje',
    'contact.form.type.other': 'Drugo',
    'contact.form.budget': 'Budžet',
    'contact.form.budget.select': 'Izaberite opseg...',
    'contact.form.message': 'Poruka',
    'contact.form.submit': 'Pošalji Zahtev',
    'contact.success.title': 'Poruka Poslata',
    'contact.success.desc': 'Hvala što ste kontaktirali RDS. Javićemo se uskoro.',
    'contact.success.reset': 'Pošalji novu poruku',

    // Chat
    'chat.welcome': 'Zdravo. Ja sam RDS Virtualni Asistent. Kako vam mogu pomoći oko naših usluga danas?',
    'chat.placeholder': 'Pitajte o našim uslugama...',
    'chat.header': 'RDS Asistent',
    'chat.online': 'Online',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};