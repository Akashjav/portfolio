import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { activityStats, about, profile, screenTime, statusLine } from '@/data.js';
import { useNow, formatTime, formatDateLong } from '@/lib/time';

function WifiBattery() {
  return (
    <div className="flex items-center gap-2 text-white/80">
      <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden>
        <path d="M8 9.6a1.4 1.4 0 1 0 0 2.4 1.4 1.4 0 0 0 0-2.4Zm0-3.4c-1.3 0-2.5.5-3.4 1.3l1.2 1.2A3.3 3.3 0 0 1 8 7.9c.8 0 1.6.3 2.2.8l1.2-1.2A4.9 4.9 0 0 0 8 6.2Zm0-3.4c-2.2 0-4.2.8-5.7 2.2L3.5 6.2A6.4 6.4 0 0 1 8 4.4c1.7 0 3.3.7 4.5 1.8l1.2-1.2A8 8 0 0 0 8 2.8Z" />
      </svg>
      <span className="text-[12px] font-medium">100%</span>
      <span className="flex h-[12px] w-[22px] items-center rounded-[4px] border border-white/40 p-[1.5px]">
        <span className="h-full w-full rounded-[2px] bg-white/90" />
      </span>
    </div>
  );
}

export function HomeStatusBar() {
  const now = useNow();
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-7 pt-2">
      <span className="text-[12px] font-semibold tracking-wide text-white/85">
        {formatTime(now)} <span className="ml-1 text-white/55">{formatDateLong(now).slice(0, 3)} {now.getDate()} {now.toLocaleDateString('en-GB', { month: 'short' })}</span>
      </span>
      <WifiBattery />
    </div>
  );
}

export function AppIcon({ kind, label, href, onClick, size = 'normal', hideLabel = false }) {
  const large = size === 'large';
  const iconSize = large ? 'h-[68px] w-[68px] sm:h-[74px] sm:w-[74px]' : 'h-12 w-12';

  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group flex min-w-0 flex-col items-center gap-1.5 rounded-xl p-1 text-center focus-visible:outline-none"
      whileHover={{ y: -4, scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      aria-label={label}
    >
      <span className={`app-icon-mask app-icon-${kind} relative block shrink-0 ${iconSize}`}>
        <IconArtwork kind={kind} />
      </span>
      {!hideLabel && <span className="max-w-full truncate text-[10px] font-medium leading-tight text-white/90 sm:text-[11px]">{label}</span>}
    </motion.a>
  );
}

export function IconArtwork({ kind }) {
  const common = { width: '100%', height: '100%', viewBox: '0 0 1024 1024', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' };
  const shine = <path d="M0 0h1024v220C756 300 304 286 0 220V0Z" fill="white" opacity=".15" />;

  if (kind === 'kaeyaskee') return <span className="kaeyaskee-reference-art" role="img" aria-label="Neon sports car app icon" />;
  if (kind === 'resume') return <span className="resume-reference-art" role="img" aria-label="Resume document download app icon" />;

  if (kind === 'grad') {
    return <svg {...common}><defs><linearGradient id="grad-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a33cff"/><stop offset=".52" stopColor="#5613c8"/><stop offset="1" stopColor="#210a62"/></linearGradient><linearGradient id="grad-bubble" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#d9c3ff"/></linearGradient><filter id="grad-neon" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1024" height="1024" fill="url(#grad-icon)"/>{shine}<path d="M245 470c0-75 61-136 136-136h262c75 0 136 61 136 136v112c0 75-61 136-136 136H489l-125 92v-92h-0c-66 0-119-53-119-119V470Z" fill="url(#grad-bubble)" filter="url(#grad-neon)"/><circle cx="435" cy="526" r="24" fill="#5c20b6"/><circle cx="557" cy="526" r="24" fill="#5c20b6"/><circle cx="679" cy="526" r="24" fill="#5c20b6"/><path d="m512 154 348 145-348 145-348-145 348-145Z" fill="url(#grad-bubble)" filter="url(#grad-neon)"/><path d="M292 340v107c0 69 99 127 220 127s220-58 220-127V340l-220 95-220-95Z" fill="#f3eaff"/><path d="M843 309v155" stroke="#fff" strokeWidth="22" strokeLinecap="round" filter="url(#grad-neon)"/><circle cx="843" cy="480" r="25" fill="#ff72ec"/></svg>;
  }
  if (kind === 'kaeyaskee') {
    return <svg {...common}><defs><linearGradient id="car-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1c1c1e" /><stop offset="1" stopColor="#ff2d55" /></linearGradient></defs><rect width="1024" height="1024" fill="url(#car-icon)" />{shine}<path d="m217 544 80-143c14-25 40-40 69-40h281c32 0 61 17 76 45l61 113h24c33 0 60 27 60 60v39c0 31-25 56-56 56h-29c-10 45-49 78-97 78s-87-33-97-78H432c-10 45-49 78-97 78s-87-33-97-78h-21c-31 0-56-25-56-56v-35c0-32 24-59 56-63Zm145-124-43 77h391l-41-77H362Z" fill="white"/><circle cx="335" cy="672" r="37" fill="#242426"/><circle cx="335" cy="672" r="16" fill="white"/><circle cx="687" cy="672" r="37" fill="#242426"/><circle cx="687" cy="672" r="16" fill="white"/><path d="M813 514h106v106H813c-29 0-53-24-53-53s24-53 53-53Z" fill="#ff2d55"/><path d="m866 529 11 23 25 4-18 18 4 25-22-12-23 12 4-25-18-18 25-4 12-23Z" fill="white" /></svg>;
  }
  if (kind === 'question') {
    return <svg {...common}><defs><linearGradient id="project-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff6878" /><stop offset=".52" stopColor="#c51d42" /><stop offset="1" stopColor="#4a071d" /></linearGradient><filter id="project-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1024" height="1024" fill="url(#project-icon)" />{shine}<path d="M222 756 443 276c14-31 37-48 69-48s55 17 69 48l221 480H692L512 365 332 756H222Z" fill="white" filter="url(#project-glow)"/><path d="M339 622c116-53 229-81 371-89" stroke="#ff9aa8" strokeWidth="38" strokeLinecap="round" filter="url(#project-glow)"/></svg>;
  }
  if (kind === 'skills') {
    return <svg {...common}><defs><linearGradient id="skills-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#168bff" /><stop offset=".52" stopColor="#073dba" /><stop offset="1" stopColor="#231090" /></linearGradient><filter id="skills-glow"><feGaussianBlur stdDeviation="16" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1024" height="1024" fill="url(#skills-icon)" />{shine}<path d="m350 349-126 120 126 120M674 349l126 120-126 120M579 314 443 632" stroke="white" strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" filter="url(#skills-glow)"/><path d="M290 790c130-105 315-105 444 0" stroke="#18e9ff" strokeWidth="24" strokeLinecap="round" filter="url(#skills-glow)"/><circle cx="270" cy="790" r="52" fill="#13efff" filter="url(#skills-glow)"/><circle cx="512" cy="718" r="52" fill="#55cfff" filter="url(#skills-glow)"/><circle cx="754" cy="790" r="52" fill="#d66aff" filter="url(#skills-glow)"/></svg>;
  }
  if (kind === 'education') {
    return <svg {...common}><defs><linearGradient id="edu-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe56c" /><stop offset=".48" stopColor="#d99012" /><stop offset="1" stopColor="#6d3000" /></linearGradient><filter id="edu-glow"><feGaussianBlur stdDeviation="13" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1024" height="1024" fill="url(#edu-icon)" />{shine}<path d="m152 390 360-150 360 150-360 150-360-150Zm154 60v90c0 38 92 80 206 80s206-42 206-80v-90l-206 85-206-85Z" fill="#fff1ad" filter="url(#edu-glow)"/><path d="M272 695q120-78 240 0 120-78 240 0v96q-120-78-240 0-120-78-240 0v-96Z" fill="white" filter="url(#edu-glow)"/><path d="M780 416v140" stroke="#fff1ad" strokeWidth="24" strokeLinecap="round"/></svg>;
  }
  if (kind === 'github') {
    return <svg {...common}><rect width="1024" height="1024" fill="#161b22" />{shine}<g transform="translate(170 170) scale(28)"><path fill="white" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.087-.744.084-.729.084-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.304.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.006.404 2.292-1.552 3.295-1.23 3.295-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.216.69.825.573C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" /></g></svg>;
  }
  if (kind === 'instagram') {
    return <svg {...common}><defs><linearGradient id="instagram-icon" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#ffd26a" /><stop offset=".42" stopColor="#ff3d81" /><stop offset="1" stopColor="#7b2cff" /></linearGradient></defs><rect width="1024" height="1024" fill="url(#instagram-icon)" />{shine}<rect x="238" y="238" width="548" height="548" rx="154" fill="none" stroke="white" strokeWidth="58"/><circle cx="512" cy="512" r="132" fill="none" stroke="white" strokeWidth="58"/><circle cx="686" cy="340" r="42" fill="white" /></svg>;
  }
  if (kind === 'mail') {
    return <svg {...common}><defs><linearGradient id="mail-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0a84ff" /><stop offset="1" stopColor="#0040a8" /></linearGradient></defs><rect width="1024" height="1024" fill="url(#mail-icon)" />{shine}<rect x="188" y="290" width="648" height="444" rx="72" fill="white"/><path d="m210 350 302 244 302-244" stroke="#0a84ff" strokeWidth="35" strokeLinecap="round" strokeLinejoin="round"/><path d="m210 682 214-192M814 682 600 490" stroke="#0a84ff" strokeWidth="28" strokeLinecap="round" /></svg>;
  }
  if (kind === 'linkedin') {
    return <svg {...common}><rect width="1024" height="1024" fill="#0a66c2" />{shine}<text x="512" y="672" fill="white" fontSize="430" fontWeight="700" textAnchor="middle" fontFamily="Arial, sans-serif">in</text></svg>;
  }
  if (kind === 'whatsapp') {
    return <svg {...common}><defs><linearGradient id="whatsapp-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30d158" /><stop offset="1" stopColor="#087f35" /></linearGradient></defs><rect width="1024" height="1024" fill="url(#whatsapp-icon)" />{shine}<path d="M512 178c-184 0-334 146-334 326 0 61 17 120 50 171l-43 154 163-43c49 27 105 41 164 41 184 0 334-146 334-326S696 178 512 178Z" fill="white"/><path d="M430 344c-8-18-17-19-25-19h-22c-8 0-19 3-29 13-10 11-38 37-38 90s39 104 44 111c5 7 76 119 187 162 92 36 111 30 131 28 20-2 63-26 72-51 9-25 9-47 6-52-2-4-9-7-20-12-11-5-62-31-72-34-10-4-17-5-24 6-7 11-28 34-34 41-6 7-13 8-24 3-11-5-46-17-88-53-33-29-55-64-61-75-6-11-1-17 5-23 5-5 11-12 16-18 5-6 7-11 10-18 3-7 1-13-1-18-2-5-25-60-33-81Z" fill="#20a84b" /></svg>;
  }
  return <svg {...common}><defs><linearGradient id="resume-icon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#cfcfd2" /></linearGradient></defs><rect width="1024" height="1024" fill="url(#resume-icon)" />{shine}<rect x="282" y="184" width="460" height="600" rx="44" fill="#29292c"/><path d="M380 350h264M380 450h264M380 550h188" stroke="white" strokeWidth="28" strokeLinecap="round" opacity=".9"/><path d="M512 676V512m0 164-66-66m66 66 66-66" stroke="white" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function StatusWidget({ compact = false }) {
  const navigate = useNavigate();
  return (
    <motion.a
      href="/kaeyaskee"
      onClick={(event) => { event.preventDefault(); navigate('/kaeyaskee'); }}
      className={`glass flex items-center gap-3 p-3 text-left transition-transform hover:scale-[1.015] ${compact ? '' : 'w-full'}`}
      whileTap={{ scale: 0.98 }}
      aria-label="Akash M. — Beyond the Code, open work status"
    >
      <span className="app-icon-mask app-icon-luffy flex h-12 w-12 shrink-0">
        <img src="/luffy-sunset-icon.png" alt="" className="h-full w-full object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold text-white">{statusLine.appTitle}</span>
          <span className="text-[10px] text-white/40">{statusLine.timeAgo}</span>
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[10px]" style={{ color: 'var(--green)' }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--green)' }} />{statusLine.status}
        </span>
        <span className="mt-2 flex items-center">
          {statusLine.steps.map((step, index) => (
            <span className="flex flex-1 items-center last:flex-none" key={step}>
              <span className="flex flex-col items-center gap-0.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--green)' }} />
                <span className="text-[7px] text-white/50">{step}</span>
              </span>
              {index < statusLine.steps.length - 1 && <span className="mx-0.5 -mt-2 h-px flex-1" style={{ background: 'var(--green)' }} />}
            </span>
          ))}
        </span>
      </span>
    </motion.a>
  );
}

export function NotesWidget() {
  const navigate = useNavigate();
  return (
    <motion.a href="/about" onClick={(event) => { event.preventDefault(); navigate('/about'); }} className="glass flex min-h-[156px] flex-col p-4 text-left transition-transform hover:scale-[1.015]" whileTap={{ scale: 0.98 }} aria-label="About Akash">
      <span className="flex items-center gap-2 text-[11px] font-semibold text-white/90">
        <span className="flex h-6 w-6 items-center justify-center rounded-[7px]" style={{ background: 'var(--notes-yellow)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M5 4.5h14v15H5v-15Z" stroke="#211b00" strokeWidth="2" /><path d="M8.5 9h7M8.5 13h7M8.5 17h4" stroke="#211b00" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </span>
        Notes
      </span>
      <span className="mt-3 text-[15px] font-semibold leading-tight text-white">Hi, I&apos;m Akash</span>
      <span className="mt-2 line-clamp-3 text-[10px] leading-[1.45] text-white/60">{about.bio} Based in {profile.location}.</span>
      <span className="mt-auto pt-2 text-[9px] text-white/35">Today</span>
    </motion.a>
  );
}

function Ring({ color, progress, radius, stroke }) {
  const circumference = 2 * Math.PI * radius;
  return <circle cx="90" cy="90" r={radius} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} transform="rotate(-90 90 90)" />;
}

export function ActivityWidget() {
  const ringData = [
    { key: 'ship', data: activityStats.ship, color: 'var(--ring-ship)', radius: 70 },
    { key: 'code', data: activityStats.code, color: 'var(--ring-code)', radius: 53 },
    { key: 'grow', data: activityStats.grow, color: 'var(--ring-grow)', radius: 36 },
  ];
  return (
    <motion.div className="glass flex min-h-[156px] flex-col p-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
      <span className="text-[10px] font-semibold tracking-[0.16em] text-white/55">{activityStats.title}</span>
      <div className="mt-1 flex items-center gap-2.5">
        <svg className="h-[88px] w-[88px] shrink-0" viewBox="0 0 180 180" aria-label="Weekly activity rings">
          {ringData.map(({ key, color, radius }) => <circle key={`${key}-bg`} cx="90" cy="90" r={radius} fill="none" stroke="white" strokeOpacity=".08" strokeWidth="11" />)}
          {ringData.map(({ key, data, color, radius }) => <Ring key={key} color={color} progress={Math.min(data.value / data.goal, 1)} radius={radius} stroke={11} />)}
        </svg>
        <div className="min-w-0 flex-1 space-y-1.5">
          {ringData.map(({ key, data, color }) => (
            <div key={key} className="flex items-center justify-between gap-2 text-[9px]">
              <span className="flex items-center gap-1.5 text-white/65"><span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />{key.toUpperCase()}</span>
              <span className="font-medium text-white/90">{data.value}/{data.goal} <span className="text-white/40">{data.label}</span></span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ScreenTimeWidget() {
  return (
    <motion.div className="glass flex min-h-[174px] flex-col p-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
      <span className="flex items-center gap-2 text-[10px] font-semibold tracking-wide text-white/80"><span className="flex h-4 w-4 items-center justify-center text-white/65" aria-hidden><svg width="13" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 3h10M7 21h10M8 3c0 4 2 5 4 6-2 1-4 2-4 6m8-12c0 4-2 5-4 6 2 1 4 2 4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M7 3h10M7 21h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span> Screen Time</span>
      <span className="mt-0.5 text-[20px] font-semibold tracking-tight text-white">{screenTime.dailyAverage}</span>
      <span className="text-[9px] text-white/45">Daily Average</span>
      <div className="mt-2 flex h-[36px] items-end justify-between gap-1 border-b border-white/10 px-1">
        {screenTime.days.map(({ day, height }, index) => <span key={`${day}-${index}`} className="flex h-full flex-1 flex-col justify-end gap-1"><span className="w-full rounded-t-sm" style={{ height: `${height * 100}%`, background: 'var(--screentime-blue)' }} /><span className="text-center text-[8px] text-white/40">{day}</span></span>)}
      </div>
      <div className="mt-2 space-y-1">
        {screenTime.breakdown.map(({ app, time }) => <div className="flex items-center justify-between text-[8px]" key={app}><span className="text-white/60">{app}</span><span className="text-white/85">{time}</span></div>)}
      </div>
    </motion.div>
  );
}

export function Dock({ onMail, mailOpen = false, mailButtonRef }) {
  return (
    <motion.nav className="glass flex items-center gap-3 px-3 py-2.5 sm:gap-4 sm:px-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} aria-label="Quick links">
      <AppIcon kind="github" label="GitHub" href={profile.github} size="large" hideLabel />
      <motion.button ref={mailButtonRef} type="button" onClick={onMail} className="group flex min-w-0 flex-col items-center gap-1.5 rounded-xl p-1 text-center focus-visible:outline-none" whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.94 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }} aria-label="Email Akash" aria-haspopup="dialog" aria-expanded={mailOpen}>
        <span className="app-icon-mask app-icon-mail relative block h-[68px] w-[68px] shrink-0 sm:h-[74px] sm:w-[74px]" aria-hidden="true"><IconArtwork kind="mail" /></span>
      </motion.button>
      <AppIcon kind="linkedin" label="LinkedIn" href={profile.linkedin} size="large" hideLabel />
      <AppIcon kind="instagram" label="Instagram" href={profile.instagram} size="large" hideLabel />
      <AppIcon kind="whatsapp" label="WhatsApp" href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} size="large" hideLabel />
    </motion.nav>
  );
}
