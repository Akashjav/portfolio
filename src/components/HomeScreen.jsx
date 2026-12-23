import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Monitor } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import IpadFrame from '@/components/IpadFrame';
import { AppIcon, Dock, HomeStatusBar, IconArtwork, NotesWidget, StatusWidget } from '@/components/HomeWidgets';
import StoryWidget from '@/components/StoryWidget';
import { profile } from '@/data.js';
import '@/components/HomeMailMenu.css';

const MAIL_ADDRESS = profile.email;

const appLinks = [
  { kind: 'question', label: 'Your Project', href: '/hire-me' },
  { kind: 'luffy', label: 'LUFFY', href: '/luffy' },
  { kind: 'grad', label: 'Grad Alumni Chat', href: '/grad-alumni-chat' },
  { kind: 'kaeyaskee', label: 'KAEYASKEE', href: '/kaeyaskee' },
  { kind: 'skills', label: 'Skills', href: '/skills' },
  { kind: 'education', label: 'Education', href: '/education' },
  { kind: 'resume', label: 'Resume', href: '/resume' },
];

export default function HomeScreen({ onLock }) {
  const navigate = useNavigate();
  const [mailOpen, setMailOpen] = useState(false);
  const stageRef = useRef(null);
  const mailButtonRef = useRef(null);
  const closeMailMenu = () => {
    setMailOpen(false);
    mailButtonRef.current?.focus();
  };

  return (
    <IpadFrame wide>
      <div className="home-screen-stage relative aspect-[4/3] overflow-hidden bg-black sm:aspect-[16/10]" ref={stageRef}>
        <HomeStatusBar />

        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-[45%] top-[48%] h-[65%] w-[57%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'var(--violet-cloud)', opacity: 'var(--violet-cloud-opacity)', filter: 'blur(92px)' }} />
          <div className="absolute right-[-5%] top-[-18%] h-[45%] w-[35%] rounded-full" style={{ background: 'var(--violet)', opacity: 0.08, filter: 'blur(80px)' }} />
        </div>

        <main className="home-screen-layout absolute inset-x-[5.5%] bottom-[16%] top-[8%] grid min-h-0 grid-cols-[1.25fr_0.7fr_1fr] gap-3 sm:gap-4">
          <motion.section className="flex min-h-0 flex-col gap-3 sm:gap-4" initial="hidden" animate="show" variants={columnVariants} aria-label="About widgets">
            <StatusWidget />
            <NotesWidget />
          </motion.section>

          <motion.section className="home-activity-column grid min-h-0 grid-rows-2 gap-3 sm:gap-4" initial="hidden" animate="show" variants={columnVariants} transition={{ delay: 0.08 }} aria-label="About Akash">
            <StoryWidget stageRef={stageRef} />
          </motion.section>

          <motion.section className="grid min-h-0 grid-cols-3 content-start gap-x-2 gap-y-4 pt-1 sm:gap-x-3 sm:gap-y-5" initial="hidden" animate="show" variants={iconGridVariants} aria-label="Portfolio apps">
            {appLinks.map((app) => <AppIcon key={app.label} {...app} size="large" onClick={(event) => { event.preventDefault(); navigate(app.href); }} />)}
          </motion.section>
        </main>

        <div className="absolute bottom-[3.5%] left-1/2 z-20 -translate-x-1/2">
          <Dock onMail={() => setMailOpen((open) => !open)} mailOpen={mailOpen} mailButtonRef={mailButtonRef} />
        </div>

        <AnimatePresence>
          {mailOpen && <MailMenu stageRef={stageRef} mailButtonRef={mailButtonRef} onClose={closeMailMenu} />}
        </AnimatePresence>

        <button onClick={onLock} className="absolute bottom-1 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70 opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100" aria-label="Return to lock screen" />
      </div>
    </IpadFrame>
  );
}

function MailMenu({ stageRef, mailButtonRef, onClose }) {
  const [copied, setCopied] = useState(false);
  const [placement, setPlacement] = useState({ left: 16, top: 16, width: 372, maxHeight: 'calc(100% - 32px)' });
  const reduceMotion = useReducedMotion();
  const menuRef = useRef(null);
  const firstRowRef = useRef(null);
  const copyTimeoutRef = useRef(null);
  const iconCopyRef = useRef(null);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL_ADDRESS}`;
  const outlookUrl = `https://outlook.office.com/mail/deeplink/compose?to=${MAIL_ADDRESS}`;

  useLayoutEffect(() => {
    const focusFrame = window.requestAnimationFrame(() => firstRowRef.current?.focus());
    const updatePlacement = () => {
      const stage = stageRef.current;
      const icon = mailButtonRef.current?.querySelector('.app-icon-mask');
      const menu = menuRef.current;
      if (!stage || !icon || !menu) return;

      const stageRect = stage.getBoundingClientRect();
      const buttonRect = mailButtonRef.current.getBoundingClientRect();
      const iconWidth = icon.offsetWidth;
      const iconHeight = icon.offsetHeight;
      const width = Math.min(372, Math.max(0, stageRect.width - 32));
      const iconLeft = buttonRect.left + buttonRect.width / 2 - iconWidth / 2 - stageRect.left;
      const iconTop = buttonRect.top + buttonRect.height / 2 - iconHeight / 2 - stageRect.top;
      const height = menu.offsetHeight;
      const availableAbove = Math.max(0, iconTop - 16);
      const gap = Math.min(60, Math.max(8, availableAbove - height));
      const maxHeight = Math.max(100, availableAbove - gap);
      const menuHeight = Math.min(height, maxHeight);
      const top = Math.max(16, iconTop - gap - menuHeight);
      const mobile = window.innerWidth < 768;
      const desiredLeft = mobile ? (stageRect.width - width) / 2 : iconLeft - iconWidth * 0.075;
      const left = Math.max(16, Math.min(desiredLeft, stageRect.width - width - 16));

      setPlacement({ left, top, width, maxHeight });
      iconCopyRef.current?.style.setProperty('--mail-icon-size', `${iconWidth}px`);
      iconCopyRef.current?.style.setProperty('--mail-icon-height', `${iconHeight}px`);
      iconCopyRef.current?.style.setProperty('--mail-icon-left', `${iconLeft}px`);
      iconCopyRef.current?.style.setProperty('--mail-icon-top', `${iconTop}px`);
    };

    const positionFrame = window.requestAnimationFrame(updatePlacement);
    window.addEventListener('resize', updatePlacement);
    window.addEventListener('orientationchange', updatePlacement);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.cancelAnimationFrame(positionFrame);
      window.removeEventListener('resize', updatePlacement);
      window.removeEventListener('orientationchange', updatePlacement);
    };
  }, [mailButtonRef, stageRef]);

  useEffect(() => () => window.clearTimeout(copyTimeoutRef.current), []);

  const copyAddress = async () => {
    let copiedSuccessfully = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(MAIL_ADDRESS);
        copiedSuccessfully = true;
      }
    } catch {
      copiedSuccessfully = false;
    }

    if (!copiedSuccessfully) {
      const field = document.createElement('textarea');
      field.value = MAIL_ADDRESS;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try {
        copiedSuccessfully = document.execCommand('copy');
      } catch {
        copiedSuccessfully = false;
      }
      field.remove();
    }

    if (copiedSuccessfully) {
      setCopied(true);
      firstRowRef.current?.focus();
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = menuRef.current?.querySelectorAll('button:not(:disabled), a[href]');
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const overlayState = (visible) => reduceMotion
    ? { opacity: visible ? 1 : 0 }
    : { opacity: visible ? 1 : 0, backdropFilter: visible ? 'blur(12px)' : 'blur(0px)' };

  return (
    <>
      <motion.div
        className="home-mail-overlay"
        initial={overlayState(false)}
        animate={overlayState(true)}
        exit={{ ...overlayState(false), transition: { duration: reduceMotion ? 0.12 : 0.18 } }}
        transition={{ duration: reduceMotion ? 0.12 : 0.25 }}
        onClick={onClose}
        onWheel={(event) => { if (!menuRef.current?.contains(event.target)) event.preventDefault(); }}
        onTouchMove={(event) => { if (!menuRef.current?.contains(event.target)) event.preventDefault(); }}
        aria-hidden="true"
      />
      <motion.button
        ref={iconCopyRef}
        type="button"
        className="home-mail-icon-copy"
        aria-hidden="true"
        tabIndex={-1}
        aria-label="Email Akash"
        aria-haspopup="dialog"
        aria-expanded="true"
        initial={{ opacity: 0, scale: reduceMotion ? 1.15 : 1 }}
        animate={{ opacity: 1, scale: 1.15 }}
        exit={{ opacity: 0, scale: 1.15, transition: { duration: reduceMotion ? 0.12 : 0.18 } }}
        transition={{ duration: reduceMotion ? 0.12 : 0.25 }}
        onClick={onClose}
      ><span className="app-icon-mask app-icon-mail"><IconArtwork kind="mail" /></span></motion.button>
      <motion.section
        ref={menuRef}
        className="home-mail-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Email Akash"
        tabIndex={-1}
        style={placement}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        exit={reduceMotion ? { opacity: 0, transition: { duration: 0.12 } } : { opacity: 0, scale: 0.85, transition: { duration: 0.18 } }}
        transition={{ duration: reduceMotion ? 0.12 : 0.3, ease: [0.3, 1.3, 0.5, 1] }}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <header className="home-mail-header">
          <h2>Email Akash</h2>
          <p>{MAIL_ADDRESS}</p>
        </header>
        <div className="home-mail-header-divider" />
        <div className="home-mail-actions">
          <button ref={firstRowRef} className="home-mail-action" type="button" onClick={copyAddress}>
            <span>{copied ? 'Copied' : 'Copy address'}</span>
            {copied ? <Check size={23} aria-hidden="true" /> : <Copy size={23} aria-hidden="true" />}
          </button>
          <a className="home-mail-action" href={gmailUrl} target="_blank" rel="noopener noreferrer" onClick={onClose}><span>Open in Gmail</span><Mail size={23} aria-hidden="true" /></a>
          <a className="home-mail-action" href={outlookUrl} target="_blank" rel="noopener noreferrer" onClick={onClose}><span>Open in Outlook</span><ExternalLink size={23} aria-hidden="true" /></a>
          <a className="home-mail-action" href={`mailto:${MAIL_ADDRESS}`} onClick={onClose}><span>Open mail app</span><Monitor size={23} aria-hidden="true" /></a>
        </div>
        <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
      </motion.section>
    </>
  );
}

const columnVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const iconGridVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, delayChildren: 0.1, staggerChildren: 0.06 } },
};
