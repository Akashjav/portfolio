import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import AppPage from '@/components/AppPage';
import HomeScreen from '@/components/HomeScreen';
import LockScreen from '@/components/LockScreen';

const appSlugs = new Set(['grad-alumni-chat', 'kaeyaskee', 'luffy', 'skills', 'education', 'resume', 'about', 'hire-me']);

export default function App() {
  return <BrowserRouter><PortfolioExperience /></BrowserRouter>;
}

function PortfolioExperience() {
  const location = useLocation();
  const navigate = useNavigate();
  const [unlocked, setUnlocked] = useState(false);
  const slug = location.pathname.slice(1);
  const isAppPage = appSlugs.has(slug);

  useEffect(() => {
    if (isAppPage) setUnlocked(true);
  }, [isAppPage]);

  const closeApp = () => {
    setUnlocked(true);
    navigate('/');
  };

  return (
    <div className="page-shell relative flex min-h-screen items-center justify-center p-4">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(138,28,255,0.14), transparent 65%)' }} />
      <AnimatePresence mode="wait" initial={false}>
        {isAppPage ? (
          <motion.div
            key={`page-${slug}`}
            className="w-full"
            initial={{ opacity: 0, scale: 0.93, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02, y: -8, filter: 'blur(5px)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <AppPage slug={slug} onClose={closeApp} />
          </motion.div>
        ) : !unlocked ? (
          <motion.div
            key="lock"
            className="w-full"
            exit={{ y: -80, opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <LockScreen unlocked={unlocked} onUnlock={() => setUnlocked(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            className="w-full"
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <HomeScreen onLock={() => setUnlocked(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
