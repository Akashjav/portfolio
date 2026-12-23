import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Braces, Check, Copy, Database, Download, ExternalLink, Github, GraduationCap, Instagram, Linkedin, Mail, MapPin, MessageCircle, Network, PanelsTopLeft, Phone, UsersRound } from 'lucide-react';
import { about, education, profile, projects, skills } from '@/data.js';
import { HomeStatusBar, IconArtwork } from '@/components/HomeWidgets';
import IpadFrame from '@/components/IpadFrame';
import { formatTime, useNow } from '@/lib/time';
import '@/components/SkillsPasses.css';
import '@/components/EducationJourney.css';
import '@/components/ResumeChat.css';
import LuffyPage from '@/components/LuffyPage';

const pageMeta = {
  'grad-alumni-chat': { icon: 'grad', eyebrow: 'Project app', label: 'Grad Alumni Chat' },
  kaeyaskee: { icon: 'kaeyaskee', eyebrow: 'Project app', label: 'KAEYASKEE' },
  luffy: { icon: 'luffy', eyebrow: 'Project app', label: 'LUFFY' },
  skills: { icon: 'skills', eyebrow: 'Portfolio app', label: 'Skills' },
  education: { icon: 'education', eyebrow: 'Portfolio app', label: 'Education' },
  resume: { icon: 'resume', eyebrow: 'Portfolio app', label: 'Resume' },
  about: { icon: 'question', eyebrow: 'Portfolio app', label: 'About' },
  'hire-me': { icon: 'question', eyebrow: 'Portfolio app', label: 'Hire me' },
};

export default function AppPage({ slug, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const touchStart = { y: 0 };
  const handleTouchStart = (event) => {
    touchStart.y = event.touches[0].clientY;
  };
  const handleTouchEnd = (event) => {
    if (event.changedTouches[0].clientY - touchStart.y > 60) onClose();
  };

  return (
    <IpadFrame wide>
      <div className="app-page-stage relative aspect-[4/3] overflow-hidden bg-black sm:aspect-[16/10]" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: slug === 'about' ? 'radial-gradient(ellipse at 50% 35%, rgba(138,28,255,0.06), transparent 58%)' : 'radial-gradient(ellipse at 50% 35%, rgba(138,28,255,0.2), transparent 58%)' }} />
        <HomeStatusBar />
        <button onClick={onClose} className="app-page-back absolute left-[7%] top-[5%] z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#ffd60a] text-[#17130a] shadow-lg transition hover:scale-105" aria-label="Return to home screen"><ArrowLeft size={17} strokeWidth={2.5} /></button>
        <motion.main className="app-page-content relative z-10 h-full overflow-y-auto overscroll-contain px-[7%] pb-16 pt-12" initial={{ opacity: 0, scale: 0.97, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>
          {renderPage(slug)}
        </motion.main>
        <button onClick={onClose} className="absolute bottom-2 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-white/75 transition hover:bg-white" aria-label="Return home" />
      </div>
    </IpadFrame>
  );
}

function renderPage(slug) {
  if (slug === 'luffy') return <LuffyPage />;
  if (slug === 'grad-alumni-chat' || slug === 'kaeyaskee') return <ProjectPage slug={slug} />;
  if (slug === 'skills') return <SkillsPage />;
  if (slug === 'education') return <EducationPage />;
  if (slug === 'resume') return <ResumePage />;
  if (slug === 'about') return <AboutPage />;
  return <HireMePage />;
}

function PageHeading({ slug, title, subtitle }) {
  const meta = pageMeta[slug];
  return (
    <header className="flex flex-wrap items-start justify-between gap-5">
      <div className="flex items-center gap-4">
        <span className="app-icon-mask h-16 w-16 shrink-0 sm:h-20 sm:w-20"><IconArtwork kind={meta.icon} /></span>
        <span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">{meta.eyebrow}</span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-4xl">{title || meta.label}</h1>
          {subtitle && <p className="mt-1 text-sm text-white/55">{subtitle}</p>}
        </span>
      </div>
    </header>
  );
}

function ProjectPage({ slug }) {
  const project = projects[slug];
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeading slug={slug} title={project.title} subtitle={project.tagline} />
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:scale-[1.02]">Open <ExternalLink size={13} /></a>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"><Github size={14} /> GitHub</a>
        <span className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-white/50">Web App · {project.liveLabel}</span>
      </div>
      <CoverPreview slug={slug} project={project} />
      <div className="mt-7 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">About the project</h2>
          <p className="mt-3 text-sm leading-6 text-white/70">{project.description}</p>
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((highlight) => <li key={highlight} className="flex gap-2 text-xs leading-5 text-white/70"><Check size={15} className="mt-0.5 shrink-0" style={{ color: 'var(--green)' }} />{highlight}</li>)}
          </ul>
        </section>
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Built with</h2>
          <div className="mt-3 flex flex-wrap gap-2">{project.tech.map((tech) => <span className="rounded-full bg-white/8 px-3 py-1.5 text-[10px] text-white/65" key={tech}>{tech}</span>)}</div>
          <p className="mt-6 text-xs text-white/40">{project.period}</p>
        </section>
      </div>
    </div>
  );
}

function CoverPreview({ slug, project }) {
  const [coverAvailable, setCoverAvailable] = useState(true);
  const [previewLoaded, setPreviewLoaded] = useState(false);
  return (
    <div className="relative mt-7 aspect-[16/7] overflow-hidden rounded-[22px] border border-white/10 bg-[#151518]">
      {coverAvailable ? <img src={`/covers/${slug}.png`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" onError={() => setCoverAvailable(false)} /> : null}
      {!previewLoaded && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#21124d] via-[#120a20] to-[#09090b]"><span className="app-icon-mask h-16 w-16"><IconArtwork kind={slug === 'kaeyaskee' ? 'kaeyaskee' : 'grad'} /></span><span className="text-xs text-white/45">Live preview · {project.liveLabel}</span></div>}
      <iframe title={`${project.title} live preview`} src={project.live} loading="lazy" onLoad={() => setPreviewLoaded(true)} onError={() => setPreviewLoaded(false)} className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity ${previewLoaded ? 'opacity-100' : 'opacity-0'}`} />
      <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[9px] text-white/55">Preview</span>
    </div>
  );
}

const skillPasses = [
  {
    category: 'Programming',
    color: '#FF9F0A',
    icon: Braces,
    skills: [{ name: 'Java', stackLabel: 'Java', description: 'Object-oriented language' }],
  },
  {
    category: 'Frontend',
    color: '#4DA3FF',
    icon: PanelsTopLeft,
    skills: [
      { name: 'HTML', stackLabel: 'HTML', description: 'Page structure' },
      { name: 'CSS', stackLabel: 'CSS', description: 'Styling and layout' },
      { name: 'Tailwind CSS', stackLabel: 'Tailwind CSS', description: 'Utility-first styling' },
      { name: 'React.js', stackLabel: 'React.js (basics)', description: 'Components, basics' },
    ],
  },
  {
    category: 'Backend',
    color: '#30D158',
    icon: Network,
    skills: [
      { name: 'FastAPI', stackLabel: 'FastAPI', description: 'Python API framework' },
      { name: 'REST APIs', stackLabel: 'REST APIs', description: 'Client to server' },
    ],
  },
  {
    category: 'Database',
    color: '#C77DFF',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', stackLabel: 'PostgreSQL', description: 'Relational database' },
      { name: 'Supabase', stackLabel: 'Supabase', description: 'Hosted Postgres backend' },
    ],
  },
  {
    category: 'Soft skills',
    color: '#FF6482',
    icon: UsersRound,
    skills: [
      { name: 'Leadership', stackLabel: 'Leadership' },
      { name: 'Adaptability', stackLabel: 'Adaptability' },
      { name: 'Decision Making', stackLabel: 'Decision Making' },
      { name: 'Communication', stackLabel: 'Communication' },
    ],
  },
  {
    category: 'Languages',
    color: '#FFD60A',
    icon: MessageCircle,
    skills: [
      { name: 'Tamil', stackLabel: 'Tamil' },
      { name: 'English', stackLabel: 'English' },
    ],
  },
];

function SkillsPage() {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const reduceMotion = useReducedMotion();
  const selectedPass = skillPasses[selectedIndex];
  const SelectedIcon = selectedPass.icon;

  const selectNextPass = () => setSelectedIndex((index) => (index + 1) % skillPasses.length);

  return (
    <div className="skills-screen mx-auto max-w-6xl">
      <PageHeading slug="skills" title="Skills" subtitle="Tools and strengths I bring to the build." />
      <div className="skills-board" role="group" aria-label="Skills wallet passes">
        <div className="skills-stack" role="group" aria-label="Skill categories">
          {skillPasses.map((pass, index) => {
            const Icon = pass.icon;
            const selected = index === selectedIndex;

            return (
              <button
                className={`skills-stack-pass${selected ? ' is-selected' : ''}`}
                key={pass.category}
                type="button"
                style={{ backgroundColor: pass.color, zIndex: index + 1 }}
                aria-pressed={selected}
                aria-label={`Select ${pass.category} skills`}
                onClick={() => setSelectedIndex(index)}
              >
                <Icon className="skills-stack-icon" size={28} strokeWidth={1.8} aria-hidden="true" />
                <span className="skills-stack-copy">
                  <span className="skills-stack-title">{pass.category}</span>
                  <span className="skills-stack-summary">{pass.skills.map((skill) => skill.stackLabel).join(', ')}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.section
          className="skills-open-pass"
          aria-label={`${selectedPass.category} pass`}
          animate={{ backgroundColor: selectedPass.color }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="skills-open-content"
              key={selectedIndex}
              initial={reduceMotion ? false : { x: 22, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { x: -22, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.3, 1.3, 0.5, 1] }}
            >
              <header className="skills-open-header">
                <span className="skills-pass-count">Pass {selectedIndex + 1} of {skillPasses.length}</span>
                <h2 className="skills-open-title">{selectedPass.category}</h2>
                <SelectedIcon className="skills-open-icon" size={30} strokeWidth={1.8} aria-hidden="true" />
              </header>
              <div className="skills-tear-line" aria-hidden="true"><span /></div>
              <ul className="skills-open-list">
                {selectedPass.skills.map((skill) => (
                  <li className="skills-open-row" key={skill.name}>
                    <span className="skills-row-name">{skill.name}</span>
                    {skill.description && <span className="skills-row-description">{skill.description}</span>}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <button className="skills-next-button" type="button" onClick={selectNextPass}>Next pass</button>
        </motion.section>
      </div>
    </div>
  );
}

const educationStops = [
  { city: 'Mettur', travel: 'Start in Mettur, 2019 – 2020', qualification: 'SSLC (Secondary School)', school: 'M.A.M Matric Hr Sec School', result: '78%', color: '#B98CFF', mapPoint: { x: 493, y: 75 } },
  { city: 'Mettur', travel: 'Stay in Mettur, 2021 – 2022', qualification: 'HSC (Higher Secondary)', school: 'M.A.M Matric Hr Sec School', result: '87%', color: '#FFD60A', mapPoint: { x: 493, y: 75 } },
  { city: 'Coimbatore', travel: 'Arrive in Coimbatore, 2023 – 2027', qualification: 'B.E. Computer Science & Engineering', school: 'Hindusthan College of Engineering and Technology', result: 'CGPA 8.4', color: '#C6FF3D', mapPoint: { x: 99, y: 437 } },
];

function EducationPage() {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const reduceMotion = useReducedMotion();
  const selectMettur = () => setSelectedIndex((index) => (index === 0 ? 1 : 0));

  return (
    <div className="education-screen mx-auto">
      <PageHeading slug="education" title="Education" subtitle="The path behind the portfolio." />
      <div className="education-layout">
        <div className="education-map" aria-label="Education journey map">
          <svg role="img" aria-label="Map of the route from Mettur to Coimbatore" viewBox="0 0 600 586" className="education-map-art">
            <rect width="600" height="586" fill="#221C33" />
            <path d="M0 0h230c-20 70 40 110 10 170s-110 40-140 90-60 60-100 60z" fill="#1F3A35" />
            <path d="M0 500c60-20 110 20 150 86H0z" fill="#1F3A35" />
            <g fill="none" stroke="#3B3354" strokeWidth="5">
              <path d="M456 287L277 395L99 437" />
              <path d="M437 235L456 287L600 420" />
              <path d="M493 75L600 130" />
              <path d="M277 395L330 586" />
              <path d="M99 437L130 586M99 437L0 455M244 357L190 230L60 120" />
            </g>
            <path d="M505 72C520 130 470 170 478 215S470 270 482 300S550 350 600 372" fill="none" stroke="#2F6FB5" strokeWidth="10" strokeLinecap="round" />
            <path d="M506 70c-30-4-34-26-60-30s-34-22-22-40h70c-6 22 26 34 22 52z" fill="#2F6FB5" />
            <path d="M493 75 C484 102 454 195 437 235 C420 275 426 297 393 317 C361 338 294 337 244 357 C195 377 123 424 99 437" fill="none" stroke="#0B0712" strokeWidth="17" strokeLinecap="round" />
            <path d="M493 75 C484 102 454 195 437 235 C420 275 426 297 393 317 C361 338 294 337 244 357 C195 377 123 424 99 437" fill="none" stroke="#4DA3FF" strokeWidth="10" strokeLinecap="round" />
            <g fill="#D8D2E6">
              <circle cx="437" cy="235" r="4" />
              <circle cx="456" cy="287" r="4" />
              <circle cx="244" cy="357" r="4" />
              <circle cx="277" cy="395" r="4" />
            </g>
            <g fill="#D8D2E6" fontSize="14" fontWeight="500" stroke="#221C33" strokeWidth="5" strokeLinejoin="round" style={{ paintOrder: 'stroke' }}>
              <text x="423" y="240" textAnchor="end">Bhavani</text>
              <text x="490" y="292">Erode</text>
              <text x="236" y="343" textAnchor="end">Avinashi</text>
              <text x="288" y="400">Tiruppur</text>
            </g>
          </svg>
          <button
            className={`education-pin education-pin-mettur${selectedIndex < 2 ? ' is-selected' : ''}`}
            style={{ left: `${(educationStops[0].mapPoint.x / 600) * 100}%`, top: `${(educationStops[0].mapPoint.y / 586) * 100}%`, '--pin-color': selectedIndex === 0 ? educationStops[0].color : educationStops[1].color, '--pin-duration': reduceMotion ? '0ms' : '350ms' }}
            type="button"
            aria-label="Mettur"
            aria-pressed={selectedIndex < 2}
            onClick={selectMettur}
          ><span className="education-city-label">Mettur</span><GraduationCap size={30} strokeWidth={1.8} aria-hidden="true" /></button>
          <button
            className={`education-pin education-pin-coimbatore${selectedIndex === 2 ? ' is-selected' : ''}`}
            style={{ left: `${(educationStops[2].mapPoint.x / 600) * 100}%`, top: `${(educationStops[2].mapPoint.y / 586) * 100}%`, '--pin-color': educationStops[2].color, '--pin-duration': reduceMotion ? '0ms' : '350ms' }}
            type="button"
            aria-label="Coimbatore"
            aria-pressed={selectedIndex === 2}
            onClick={() => setSelectedIndex(2)}
          ><span className="education-city-label">Coimbatore</span><GraduationCap size={30} strokeWidth={1.8} aria-hidden="true" /></button>
        </div>

        <div className="education-stops" role="group" aria-label="Education stops">
          {educationStops.map((stop, index) => (
            <button
              key={stop.travel}
              className={`education-stop${selectedIndex === index ? ' is-selected' : ''}`}
              style={{ '--stop-color': stop.color }}
              type="button"
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
            >
              <span className="education-marker" aria-hidden="true" />
              <span className="education-stop-copy">
                <span className="education-stop-travel">{stop.travel}</span>
                <span className="education-stop-qualification">{stop.qualification}</span>
                <span className="education-stop-school">{stop.school}</span>
                <span className="education-stop-result">{stop.result}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const resumeQuestions = [
  { question: 'What have you built?', answer: 'Two web apps. Grad Alumni Chat connects students with alumni, built with React and FastAPI. KAEYASKEE is an online store for RC cars and toys.' },
  { question: 'Which role?', answer: 'An entry-level Software Developer role, where I can work on real projects and grow as a developer.' },
  { question: 'Achievements?', answer: 'Grad Alumni Chat was selected among the Top 500 teams in Niral Thiruvizha.' },
  { question: 'Your degree?', answer: "B.E. Computer Science & Engineering at Hindusthan College, Coimbatore. I'm in my final year with a CGPA of 8.4." },
];

const startingResumeMessages = [
  { id: 'visitor-resume', role: 'visitor', text: 'Can I see your resume?' },
  { id: 'resume-file', role: 'attachment', text: 'Akash_resume.pdf' },
  { id: 'visitor-projects', role: 'visitor', text: 'What have you built?' },
  { id: 'akash-projects', role: 'akash', text: resumeQuestions[0].answer },
];

function ResumePage() {
  const [messages, setMessages] = useState(startingResumeMessages);
  const [isTyping, setIsTyping] = useState(false);
  const reduceMotion = useReducedMotion();
  const messageAreaRef = useRef(null);
  const timerRef = useRef(null);
  const typingRef = useRef(false);
  const messageIdRef = useRef(0);

  useEffect(() => {
    if (messageAreaRef.current) {
      messageAreaRef.current.scrollTo({ top: messageAreaRef.current.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }, [messages, isTyping, reduceMotion]);

  useEffect(() => () => {
    window.clearTimeout(timerRef.current);
    typingRef.current = false;
  }, []);

  const askResumeQuestion = (item) => {
    if (typingRef.current) return;
    typingRef.current = true;
    setMessages((current) => [...current, { id: `visitor-${messageIdRef.current++}`, role: 'visitor', text: item.question }]);
    setIsTyping(true);
    timerRef.current = window.setTimeout(() => {
      setMessages((current) => [...current, { id: `akash-${messageIdRef.current++}`, role: 'akash', text: item.answer }]);
      setIsTyping(false);
      typingRef.current = false;
      timerRef.current = null;
    }, 900);
  };

  return (
    <div className="resume-screen mx-auto">
      <PageHeading slug="resume" title="Resume" subtitle="A quick view of my experience and education." />
      <div className="resume-layout">
        <section className="resume-profile" aria-label="Akash M profile and contact links">
          <div className="resume-profile-info">
            <div className="resume-avatar" aria-hidden="true">AM</div>
            <h2 className="resume-profile-name">Akash M</h2>
            <p className="resume-profile-description">Final-year Computer Science Engineering student</p>
          </div>
          <div className="resume-contact-actions">
            <a className="resume-contact-button resume-download-button" href="/Akash_resume.pdf" download="Akash_resume.pdf"><Download size={22} aria-hidden="true" />Download resume</a>
            <a className="resume-contact-button" href={`mailto:${profile.email}`}><Mail size={22} aria-hidden="true" />Email</a>
            <a className="resume-contact-button" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={22} aria-hidden="true" />GitHub</a>
          </div>
        </section>

        <section className="resume-chat" aria-label="Resume chat preview">
          <div className="resume-message-area" role="log" aria-live="polite" ref={messageAreaRef}>
            <div className="resume-message-list">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div
                    className={`resume-message ${message.role === 'visitor' ? 'is-visitor' : 'is-akash'}${message.role === 'attachment' ? ' is-attachment' : ''}`}
                    key={message.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                  >
                    {message.role === 'attachment' ? <ResumeAttachment /> : <span className="resume-message-text">{message.text}</span>}
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    className="resume-message is-akash resume-typing"
                    key="resume-typing"
                    aria-label="Akash is typing"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                  ><span /><span /><span /></motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="resume-question-row" role="group" aria-label="Ask a question">
            {resumeQuestions.map((item) => (
              <button className="resume-question-button" key={item.question} type="button" disabled={isTyping} onClick={() => askResumeQuestion(item)}>{item.question}</button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ResumeAttachment() {
  return (
    <a className="resume-attachment-card" href="/Akash_resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open Akash_resume.pdf in a new tab">
      <span className="resume-attachment-art" aria-hidden="true">
        <span className="resume-paper">
          <span className="resume-paper-title">AKASH M</span>
          <span className="resume-paper-lines"><i /><i /><i /></span>
        </span>
      </span>
      <span className="resume-attachment-meta">
        <span className="resume-attachment-copy"><span className="resume-attachment-name">Akash_resume.pdf</span><span className="resume-attachment-type">PDF, 1 page</span></span>
        <Download size={22} aria-hidden="true" />
      </span>
    </a>
  );
}

function AboutPage() {
  const now = useNow();
  const featuredProjects = [projects['grad-alumni-chat'], projects.kaeyaskee];
  const socialLinks = [
    { label: 'GitHub', href: profile.github, Icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
    { label: 'Instagram', href: profile.instagram, Icon: Instagram },
    { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  ];

  return (
    <article className="about-sheet mx-auto max-w-[620px] pb-10 text-[14px] leading-[1.65] text-white/90 sm:text-[15px]">
      <p className="mb-3 text-center text-[11px] text-white/45">
        {now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at {formatTime(now)}
      </p>
      <header className="mb-5">
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-white sm:text-[28px]">Hi, I&apos;m Akash 👋</h1>
        <p className="mt-2">{about.bio}</p>
        <p className="mt-2">Based in {profile.location}.</p>
      </header>

      <section className="about-section">
        <h2>Work with me</h2>
        <p>{about.openTo}. I like building useful products from the first screen through the backend details that make them work.</p>
        <ul className="about-bullets">
          <li>Responsive interfaces with React, HTML and CSS</li>
          <li>REST APIs, authentication and data workflows with FastAPI</li>
          <li>Full-stack features backed by PostgreSQL and Supabase</li>
          <li>Product flows such as chat, cart, wishlist and checkout</li>
        </ul>
        <p className="mt-2 text-[13px] text-white/55">Tamil and English · {profile.location}</p>
        <nav className="mt-3 flex flex-wrap gap-2" aria-label="Contact and social links">
          {socialLinks.map(({ label, href, Icon }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="about-social">
              <Icon size={14} />{label}
            </a>
          ))}
        </nav>
      </section>

      <section className="about-section">
        <h2>What I&apos;ve built</h2>
        <ul className="about-bullets about-projects">
          {featuredProjects.map((project) => (
            <li key={project.title}>
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="about-link">{project.title}</a>
              <span> — {project.tagline}. {project.description}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[13px] text-white/55">Grad Alumni Chat was selected among the Top 500 teams in Niral Thiruvizha.</p>
      </section>

      <section className="about-section">
        <h2>My education</h2>
        <div className="about-detail-row">
          <span className="about-detail-icon"><MapPin size={16} /></span>
          <div>
            <p className="font-semibold text-white">{education[0].degree}</p>
            <p className="text-[13px] text-white/60">{education[0].school} · {education[0].place}</p>
            <p className="text-[13px] text-white/55">{education[0].period} · {education[0].score}</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>Tools I use</h2>
        <div className="space-y-2">
          {skills.filter(({ group }) => ['Programming', 'Frontend', 'Backend', 'Database'].includes(group)).map(({ group, items }) => (
            <p key={group}><span className="font-semibold text-white">{group}:</span> <span className="text-white/70">{items.join(' · ')}</span></p>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>A little about how I work</h2>
        <p>I enjoy taking an idea from a Figma screen to a working, responsive product. I pay attention to the small interactions, clear layouts and practical details that make an app feel easy to use.</p>
        <p className="mt-2">I&apos;m currently strengthening my frontend skills while building complete projects and learning from each release.</p>
        <a href="/hire-me" className="about-link mt-3 inline-flex items-center gap-1">Let&apos;s talk <ArrowUpRight size={14} /></a>
      </section>
    </article>
  );
}

function HireMePage() {
  const [toast, setToast] = useState('');
  const copy = async (value, label) => {
    await navigator.clipboard.writeText(value);
    setToast(`${label} copied`);
    window.setTimeout(() => setToast(''), 1800);
  };
  const rows = [
    { label: 'Email', value: profile.email, icon: Mail, href: `mailto:${profile.email}`, copy: true },
    { label: 'Phone', value: profile.phone, icon: Phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, copy: true },
    { label: 'GitHub', value: 'github.com/Akashjav', icon: Github, href: profile.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/akash-m-852840374', icon: ArrowUpRight, href: profile.linkedin },
  ];
  return <div className="mx-auto max-w-3xl"><PageHeading slug="hire-me" title="Let&apos;s work together" subtitle="Open to entry-level Software Developer roles." /><div className="glass mt-8 overflow-hidden">{rows.map(({ label, value, icon: Icon, href, copy: canCopy }) => <div className="flex items-center gap-3 border-b border-white/8 px-4 py-4 last:border-0" key={label}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-white/70"><Icon size={17} /></span><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="min-w-0 flex-1"><span className="block text-[10px] text-white/40">{label}</span><span className="block truncate text-sm text-white/85">{value}</span></a>{canCopy && <button onClick={() => copy(value, label)} className="rounded-lg p-2 text-white/45 transition hover:bg-white/8 hover:text-white" aria-label={`Copy ${label}`}><Copy size={15} /></button>}</div>)}</div>{toast && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-14 left-1/2 z-40 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black">{toast}</motion.div>}<p className="mt-6 text-center text-xs text-white/40">If you&apos;re building something thoughtful, I&apos;d love to hear about it.</p></div>;
}
