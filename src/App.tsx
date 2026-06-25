import { useState, useEffect, useCallback } from 'react';

/* ───────── Types ───────── */
interface Job {
  id: number;
  title: string;
  company: string;
  industry: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  featured: boolean;
}

interface JobForm {
  name: string;
  email: string;
  phone: string;
  experience: string;
  message: string;
}

interface EmployerForm {
  company: string;
  contact: string;
  email: string;
  phone: string;
  role: string;
  industry: string;
  experience: string;
  salary: string;
  location: string;
  requirements: string;
}

/* ───────── Sample Data ───────── */
const JOBS: Job[] = [
  { id: 1, title: 'Senior Software Engineer', company: 'NMB Bank', industry: 'Technology', location: 'Harare', type: 'Full-time', salary: '$85,000 – $120,000', description: 'Lead development of core banking platforms and digital payment systems.', featured: true },
  { id: 2, title: 'Investment Analyst', company: 'Old Mutual Zimbabwe', industry: 'Finance', location: 'Harare', type: 'Full-time', salary: '$65,000 – $90,000', description: 'Analyse market trends and optimise portfolio performance.', featured: false },
  { id: 3, title: 'Registered Nurse – ICU', company: 'Avenues Clinic', industry: 'Healthcare', location: 'Harare', type: 'Full-time', salary: '$45,000 – $60,000', description: 'Critical care specialist for intensive care unit.', featured: true },
  { id: 4, title: 'Civil Engineer', company: 'Infrastructure Dev Bank', industry: 'Engineering', location: 'Bulawayo', type: 'Contract', salary: '$70,000 – $95,000', description: 'Oversee national infrastructure projects.', featured: false },
  { id: 5, title: 'Corporate Lawyer', company: 'Scanlen & Holderness', industry: 'Legal', location: 'Harare', type: 'Full-time', salary: '$90,000 – $150,000', description: 'Corporate law specialist for M&A and compliance.', featured: true },
  { id: 6, title: 'Marketing Director', company: 'Econet Wireless', industry: 'Marketing', location: 'Harare', type: 'Full-time', salary: '$75,000 – $110,000', description: 'Lead brand strategy and market positioning.', featured: false },
  { id: 7, title: 'Data Scientist', company: 'Cassava Fintech', industry: 'Technology', location: 'Remote', type: 'Remote', salary: '$80,000 – $130,000', description: 'Build ML models for financial inclusion across Africa.', featured: true },
  { id: 8, title: 'Financial Controller', company: 'Delta Corporation', industry: 'Finance', location: 'Harare', type: 'Full-time', salary: '$95,000 – $140,000', description: 'Oversee financial reporting and regulatory compliance.', featured: false },
  { id: 9, title: 'Clinical Director', company: 'Cimas Medical Aid', industry: 'Healthcare', location: 'Harare', type: 'Full-time', salary: '$80,000 – $110,000', description: 'Direct clinical operations and quality standards.', featured: false },
  { id: 10, title: 'DevOps Lead', company: 'Liquid Telecom', industry: 'Technology', location: 'Harare', type: 'Full-time', salary: '$75,000 – $115,000', description: 'Build and maintain cloud infrastructure across the region.', featured: true },
];

const INDUSTRIES = ['All', 'Technology', 'Finance', 'Healthcare', 'Engineering', 'Legal', 'Marketing'];

const INDUSTRY_OPTIONS = ['Technology', 'Finance', 'Healthcare', 'Engineering', 'Legal', 'Marketing', 'Mining', 'Agriculture'];

/* ───────── WhatsApp Compilers ───────── */
const WA_NUMBER = '+263776950610';

function compileJobWhatsApp(job: Job, f: JobForm): string {
  const lines = [
    `*IGNITE PLACEMENT APPLICATION*`,
    ``,
    ` • *ROLE:* ${job.title}`,
    ` • *COMPANY:* ${job.company}`,
    ` • *INDUSTRY:* ${job.industry}`,
    ` • *NAME:* ${f.name}`,
    ` • *EMAIL:* ${f.email}`,
    ` • *PHONE:* ${f.phone}`,
    ` • *EXPERIENCE:* ${f.experience}`,
    ` • *MESSAGE:* ${f.message}`,
  ];
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function compileEmployerWhatsApp(f: EmployerForm): string {
  const lines = [
    `*IGNITE RECRUITMENT BRIEF*`,
    ``,
    ` • *COMPANY:* ${f.company}`,
    ` • *CONTACT:* ${f.contact}`,
    ` • *EMAIL:* ${f.email}`,
    ` • *PHONE:* ${f.phone}`,
    ` • *ROLE TO FILL:* ${f.role}`,
    ` • *INDUSTRY:* ${f.industry}`,
    ` • *EXPERIENCE REQUIRED:* ${f.experience}`,
    ` • *SALARY RANGE:* ${f.salary}`,
    ` • *LOCATION:* ${f.location}`,
    ` • *REQUIREMENTS:* ${f.requirements}`,
  ];
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/* ───────── Floating Input ───────── */
function FloatingInput({ id, label, type = 'text', value, onChange, required }: {
  id: string; label: string; type?: string; value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="peer w-full bg-transparent border border-white/10 rounded-xl px-4 pt-5 pb-2 text-sm text-white placeholder-transparent focus:outline-none focus:border-[#00c165] focus:ring-1 focus:ring-[#00c165]/20 transition-all duration-200"
        placeholder=" "
        required={required}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-xs text-gray-400 pointer-events-none peer-focus:text-[10px] peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-[#00c165] peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#00c165] transition-all duration-200 bg-[#131b2e] px-1"
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ id, label, value, onChange, required }: {
  id: string; label: string; value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="relative">
      <textarea
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className="peer w-full bg-transparent border border-white/10 rounded-xl px-4 pt-5 pb-2 text-sm text-white placeholder-transparent resize-none focus:outline-none focus:border-[#00c165] focus:ring-1 focus:ring-[#00c165]/20 transition-all duration-200"
        placeholder=" "
        required={required}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-xs text-gray-400 pointer-events-none peer-focus:text-[10px] peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-[#00c165] peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-[#00c165] transition-all duration-200 bg-[#131b2e] px-1"
      >
        {label}
      </label>
    </div>
  );
}

/* ───────── Toast ───────── */
function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      className={`fixed top-6 right-6 z-50 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-2 bg-[#00c165]/10 border border-[#00c165]/30 rounded-xl px-5 py-3 text-sm text-[#00c165] shadow-lg backdrop-blur-xl">
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        {message}
      </div>
    </div>
  );
}

/* ───────── Apply Modal ───────── */
function ApplyModal({ job, onClose, onSubmit, form, setForm }: {
  job: Job; onClose: () => void; onSubmit: () => void; form: JobForm; setForm: (f: JobForm) => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const update = (field: keyof JobForm) => (val: string) => setForm({ ...form, [field]: val });

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-[#131b2e] border border-white/10 rounded-t-2xl sm:rounded-2xl p-6 sm:p-8 animate-slide-up max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">Apply For</p>
            <h3 className="text-lg font-semibold tracking-tight text-white">{job.title}</h3>
            <p className="text-xs text-gray-400">{job.company} · {job.salary}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors" aria-label="Close">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="space-y-4">
          <FloatingInput id="app-name" label="Full Name" value={form.name} onChange={update('name')} required />
          <FloatingInput id="app-email" label="Email Address" type="email" value={form.email} onChange={update('email')} required />
          <FloatingInput id="app-phone" label="Phone Number" type="tel" value={form.phone} onChange={update('phone')} required />
          <FloatingInput id="app-exp" label="Years of Experience" value={form.experience} onChange={update('experience')} />
          <FloatingTextarea id="app-msg" label="Brief Message" value={form.message} onChange={update('message')} />
        </div>

        <button
          onClick={onSubmit}
          className="btn-gradient w-full mt-6 rounded-xl py-3 text-sm font-semibold text-white tracking-wide"
        >
          Send Application via WhatsApp
        </button>
        <p className="text-[10px] text-gray-500 text-center mt-3 tracking-wide">
          You will be redirected to WhatsApp to confirm.
        </p>
      </div>
    </div>
  );
}

/* ───────── Sub-components ───────── */

function Navbar({ activeView, setActiveView }: {
  activeView: 'jobs' | 'employer'; setActiveView: (v: 'jobs' | 'employer') => void;
}) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="glass-nav sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" aria-hidden="true">
            <path d="M16 2C16 2 6 16 6 23C6 28.5228 10.4772 33 16 33C21.5228 33 26 28.5228 26 23C26 16 16 2 16 2Z" fill="#00c165"/>
            <path d="M16 9C16 9 11 19 11 23C11 25.7614 13.2386 28 16 28C18.7614 28 21 25.7614 21 23C21 19 16 9 16 9Z" fill="#dcbf57"/>
          </svg>
          <div>
            <span className="text-base font-bold tracking-[0.25em] text-white">IGNITE</span>
            <span className="hidden sm:inline text-[10px] tracking-[0.15em] text-gray-500 ml-2">RECRUITMENT</span>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:flex items-center gap-5">
            <button onClick={() => scrollTo('about')} className="text-[11px] uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">About</button>
            <button onClick={() => scrollTo('services')} className="text-[11px] uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">Services</button>
          </div>
          <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
            <button
              onClick={() => setActiveView('jobs')}
              className={`px-3 sm:px-4 py-1.5 text-xs rounded-lg font-medium tracking-wide transition-all duration-200 ${
                activeView === 'jobs' ? 'bg-[#00c165]/20 text-[#00c165]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Job Seekers
            </button>
            <button
              onClick={() => setActiveView('employer')}
              className={`px-3 sm:px-4 py-1.5 text-xs rounded-lg font-medium tracking-wide transition-all duration-200 ${
                activeView === 'employer' ? 'bg-[#dcbf57]/20 text-[#dcbf57]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Employers
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-16 sm:pt-24 pb-10 sm:pb-16 px-4 sm:px-6 text-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00c165]/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-[#dcbf57]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#dcbf57]/20 bg-[#dcbf57]/5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00c165] animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#dcbf57]/80">Premier Zimbabwe Recruitment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.02em] sm:tracking-[-0.03em] leading-tight text-balance">
          <span className="text-white">Ignite Your Career.</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c165] via-[#dcbf57] to-[#00c165]">
            Command Your Future.
          </span>
        </h1>
        <p className="mt-5 text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed">
          Zimbabwe's premium recruitment conduit. We connect elite talent with visionary employers — bridging ambition with opportunity across every major industry.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#jobs"
            onClick={e => { e.preventDefault(); document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-gradient px-6 py-2.5 rounded-xl text-sm font-semibold text-white tracking-wide"
          >
            Explore Positions
          </a>
          <a
            href="https://wa.me/263776950610"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-xl text-sm font-medium text-gray-300 border border-white/10 hover:border-[#dcbf57]/30 hover:text-white transition-all duration-200"
          >
            Contact Recruiters
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── About Us ───────── */
function AboutUs() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="text-center mb-12">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2">About Ignite</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Zimbabwe's Elite Talent Conduit</h2>
        <p className="text-sm text-gray-400 mt-3 max-w-2xl mx-auto leading-relaxed">
          Founded in Harare, Ignite Recruitment Agency is built on a singular conviction — that the right placement transforms businesses and ignites careers. We combine deep local market intelligence with global recruitment standards to deliver executive-grade talent solutions across Zimbabwe's most dynamic industries.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {[
          {
            title: 'Integrity',
            desc: 'Every placement is built on transparent, ethical practices. We honour confidentiality and prioritise cultural fit as much as technical competence.',
            icon: (
              <svg className="w-6 h-6 text-[#dcbf57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            ),
          },
          {
            title: 'Innovation',
            desc: 'We leverage data-driven talent mapping and digital recruitment workflows to find candidates traditional agencies overlook.',
            icon: (
              <svg className="w-6 h-6 text-[#dcbf57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ),
          },
          {
            title: 'Impact',
            desc: 'We measure success by outcomes — how quickly our clients scale and how far our candidates rise. Zimbabwe grows when talent finds its true seat.',
            icon: (
              <svg className="w-6 h-6 text-[#dcbf57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            ),
          },
        ].map((v, i) => (
          <div key={i} className="bg-[#131b2e]/60 border border-white/10 rounded-xl p-5 sm:p-6 card-glow transition-all duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#dcbf57]/10 flex items-center justify-center mb-4">
              {v.icon}
            </div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-2">{v.title}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Services ───────── */
function Services() {
  const services = [
    {
      title: 'Executive Search',
      desc: 'Targeted C-suite and senior leadership placement. We map, vet, and present board-ready executives who align with your strategic vision.',
      icon: (
        <svg className="w-6 h-6 text-[#00c165]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Talent Mapping',
      desc: 'Comprehensive industry-specific talent landscape analysis. Understand the market before you hire with data-driven intelligence reports.',
      icon: (
        <svg className="w-6 h-6 text-[#00c165]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      title: 'Contract Staffing',
      desc: 'Flexible, pre-vetted professionals for project-based engagements. Scale your workforce with speed while we handle compliance and payroll.',
      icon: (
        <svg className="w-6 h-6 text-[#00c165]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'HR Advisory',
      desc: 'Strategic human resources consulting — from organisational design and compensation benchmarking to retention strategy and compliance.',
      icon: (
        <svg className="w-6 h-6 text-[#00c165]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-white/5">
      <div className="text-center mb-12">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2">Our Services</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Bespoke Talent Solutions</h2>
        <p className="text-sm text-gray-400 mt-3 max-w-xl mx-auto">
          End-to-end recruitment architecture designed for Zimbabwe's most ambitious organisations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {services.map((s, i) => (
          <div key={i} className="gold-border rounded-xl p-5 sm:p-6 bg-[#131b2e]/60 card-glow transition-all duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#00c165]/10 flex items-center justify-center mb-4">
              {s.icon}
            </div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-2">{s.title}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function IndustryFilter({ industries, selected, onSelect }: {
  industries: string[]; selected: string; onSelect: (v: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
      {industries.map(ind => (
        <button
          key={ind}
          onClick={() => onSelect(ind)}
          className={`shrink-0 px-3.5 py-1.5 text-xs rounded-lg font-medium tracking-wide transition-all duration-200 ${
            selected === ind
              ? 'bg-[#00c165]/15 text-[#00c165] border border-[#00c165]/30'
              : 'bg-white/5 text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
          }`}
        >
          {ind}
        </button>
      ))}
    </div>
  );
}

function JobCard({ job, applied, onApply }: { job: Job; applied: boolean; onApply: () => void }) {
  return (
    <div className={`gold-border rounded-xl p-4 sm:p-5 bg-[#131b2e]/80 card-glow transition-all duration-200 ${
      job.featured ? 'ring-1 ring-[#dcbf57]/20' : ''
    }`}>
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-white truncate">{job.title}</h3>
            {job.featured && (
              <span className="text-[9px] uppercase tracking-[0.15em] px-1.5 py-0.5 rounded bg-[#dcbf57]/10 text-[#dcbf57] border border-[#dcbf57]/20">
                Elite
              </span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-0.5">{job.company}</p>
        </div>
        <p className="text-xs font-semibold text-[#00c165] whitespace-nowrap">{job.salary}</p>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{job.description}</p>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5 text-[10px] text-gray-500 uppercase tracking-wider">
          <span>{job.location}</span>
          <span className="w-1 h-1 rounded-full bg-gray-600" />
          <span>{job.type}</span>
          <span className="w-1 h-1 rounded-full bg-gray-600" />
          <span className="text-[#dcbf57]/60">{job.industry}</span>
        </div>
        <button
          onClick={onApply}
          disabled={applied}
          className={`text-[11px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-lg transition-all duration-200 ${
            applied
              ? 'bg-[#00c165]/10 text-[#00c165] cursor-default'
              : 'bg-white/5 text-gray-300 hover:bg-[#00c165]/15 hover:text-[#00c165] hover:border-[#00c165]/20 border border-white/10'
          }`}
        >
          {applied ? 'Applied' : 'Apply Now'}
        </button>
      </div>
    </div>
  );
}

function JobSeekerView() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [appliedIds, setAppliedIds] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('ignite-applied-jobs') || '[]'); } catch { return []; }
  });
  const [form, setForm] = useState<JobForm>({ name: '', email: '', phone: '', experience: '', message: '' });

  const filtered = selectedIndustry === 'All' ? JOBS : JOBS.filter(j => j.industry === selectedIndustry);

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setForm({ name: '', email: '', phone: '', experience: '', message: '' });
  };

  const handleSubmit = useCallback(() => {
    if (!selectedJob) return;
    const url = compileJobWhatsApp(selectedJob, form);
    window.open(url, '_blank', 'noopener');
    const updated = [...new Set([...appliedIds, selectedJob.id])];
    setAppliedIds(updated);
    localStorage.setItem('ignite-applied-jobs', JSON.stringify(updated));
    setSelectedJob(null);
  }, [selectedJob, form, appliedIds]);

  return (
    <section id="jobs" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">Available Positions</p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Explore Elite Placements</h2>
        </div>
        <p className="text-xs text-gray-400">{filtered.length} {filtered.length === 1 ? 'role' : 'roles'}</p>
      </div>

      <IndustryFilter industries={INDUSTRIES} selected={selectedIndustry} onSelect={setSelectedIndustry} />

      <div className="mt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm text-gray-500">No positions open in this category right now.</p>
            <p className="text-xs text-gray-600 mt-1">Submit a general enquiry and we'll find your match.</p>
          </div>
        ) : (
          filtered.map(job => (
            <JobCard key={job.id} job={job} applied={appliedIds.includes(job.id)} onApply={() => handleApply(job)} />
          ))
        )}
      </div>

      {selectedJob && (
        <ApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} onSubmit={handleSubmit} form={form} setForm={setForm} />
      )}
    </section>
  );
}

function EmployerView({ onShowToast }: { onShowToast: (msg: string) => void }) {
  const [form, setForm] = useState<EmployerForm>(() => {
    try { return JSON.parse(localStorage.getItem('ignite-employer-draft') || 'null') || {
      company: '', contact: '', email: '', phone: '', role: '', industry: '',
      experience: '', salary: '', location: '', requirements: '',
    }; } catch { return {
      company: '', contact: '', email: '', phone: '', role: '', industry: '',
      experience: '', salary: '', location: '', requirements: '',
    }; }
  });

  useEffect(() => {
    localStorage.setItem('ignite-employer-draft', JSON.stringify(form));
  }, [form]);

  const update = (field: keyof EmployerForm) => (val: string) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSubmit = () => {
    const url = compileEmployerWhatsApp(form);
    window.open(url, '_blank', 'noopener');
    onShowToast('Recruitment brief dispatched to our team!');
  };

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="text-center mb-8">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">Employer Services</p>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Source Bespoke Talent</h2>
        <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
          Submit an executive brief and our talent architects will present you with pre-vetted, elite candidates within 48 hours.
        </p>
      </div>

      <div className="bg-[#131b2e]/60 border border-white/10 rounded-2xl p-5 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FloatingInput id="emp-company" label="Company Name" value={form.company} onChange={update('company')} required />
          <FloatingInput id="emp-contact" label="Contact Person" value={form.contact} onChange={update('contact')} required />
          <FloatingInput id="emp-email" label="Email Address" type="email" value={form.email} onChange={update('email')} required />
          <FloatingInput id="emp-phone" label="Phone Number" type="tel" value={form.phone} onChange={update('phone')} required />
          <FloatingInput id="emp-role" label="Role to Fill" value={form.role} onChange={update('role')} required />
          <div className="relative">
            <select
              id="emp-industry"
              value={form.industry}
              onChange={e => update('industry')(e.target.value)}
              className="peer w-full bg-transparent border border-white/10 rounded-xl px-4 pt-5 pb-2 text-sm text-white focus:outline-none focus:border-[#00c165] focus:ring-1 focus:ring-[#00c165]/20 transition-all duration-200 appearance-none cursor-pointer"
            >
              <option value="" disabled hidden />
              {INDUSTRY_OPTIONS.map(ind => <option key={ind} value={ind} className="bg-[#131b2e]">{ind}</option>)}
            </select>
            <label className="absolute left-4 top-4 text-xs text-gray-400 pointer-events-none peer-focus:text-[10px] peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-[#00c165] transition-all duration-200 bg-[#131b2e] px-1 peer-[&:not(:has(option[value='']:checked))]:text-[10px] peer-[&:not(:has(option[value='']:checked))]:-top-2.5 peer-[&:not(:has(option[value='']:checked))]:left-3 peer-[&:not(:has(option[value='']:checked))]:text-[#00c165]">
              Industry
            </label>
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
          <FloatingInput id="emp-exp" label="Experience Required" value={form.experience} onChange={update('experience')} />
          <FloatingInput id="emp-salary" label="Salary Range" value={form.salary} onChange={update('salary')} />
          <FloatingInput id="emp-location" label="Location" value={form.location} onChange={update('location')} />
        </div>

        <div className="mt-4">
          <FloatingTextarea id="emp-req" label="Requirements & Notes" value={form.requirements} onChange={update('requirements')} />
        </div>

        <button
          onClick={handleSubmit}
          className="btn-gradient w-full mt-6 rounded-xl py-3 text-sm font-semibold text-white tracking-wide"
        >
          Send Recruitment Brief via WhatsApp
        </button>
        <p className="text-[10px] text-gray-500 text-center mt-3 tracking-wide">
          Your draft is auto-saved. You will be redirected to WhatsApp to send.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
            <path d="M16 2C16 2 6 16 6 23C6 28.5228 10.4772 33 16 33C21.5228 33 26 28.5228 26 23C26 16 16 2 16 2Z" fill="#00c165"/>
            <path d="M16 9C16 9 11 19 11 23C11 25.7614 13.2386 28 16 28C18.7614 28 21 25.7614 21 23C21 19 16 9 16 9Z" fill="#dcbf57"/>
          </svg>
          <span className="text-xs font-semibold tracking-[0.2em] text-gray-400">IGNITE</span>
        </div>
        <p className="text-[10px] text-gray-600 tracking-wide">
          &copy; {new Date().getFullYear()} Ignite Recruitment Agency Zimbabwe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ───────── App ───────── */
export default function App() {
  const [activeView, setActiveView] = useState<'jobs' | 'employer'>('jobs');
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const showToast = useCallback((msg: string) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 3500);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0f1d] text-white font-sans flex flex-col custom-scrollbar">
      <Navbar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1">
        <Hero />
        <AboutUs />
        <Services />
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-2">
            <div className={`h-0.5 flex-1 rounded-full transition-all duration-500 ${activeView === 'jobs' ? 'bg-[#00c165]/30' : 'bg-white/5'}`} />
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">{activeView === 'jobs' ? 'Talent Discovery' : 'Client Intake'}</span>
            <div className={`h-0.5 flex-1 rounded-full transition-all duration-500 ${activeView === 'employer' ? 'bg-[#dcbf57]/30' : 'bg-white/5'}`} />
          </div>
        </div>

        {activeView === 'jobs' ? <JobSeekerView /> : <EmployerView onShowToast={showToast} />}
      </main>
      <Footer />
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
