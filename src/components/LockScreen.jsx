import { useState } from 'react';
import { motion } from 'framer-motion';
import IpadFrame from '@/components/IpadFrame';
import { useNow, formatClockDate, formatTime } from '@/lib/time';

function StatusBar({ right = true }) {
  return (
    <div className="lock-status pointer-events-none absolute inset-x-0 top-0 z-30 flex h-10 items-center justify-end px-8">
      {right && (
        <div className="flex items-center gap-2 text-white/80">
          {/* wifi */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden>
            <path d="M8 9.6a1.4 1.4 0 1 0 0 2.4 1.4 1.4 0 0 0 0-2.4Zm0-3.4c-1.3 0-2.5.5-3.4 1.3l1.2 1.2A3.3 3.3 0 0 1 8 7.9c.8 0 1.6.3 2.2.8l1.2-1.2A4.9 4.9 0 0 0 8 6.2Zm0-3.4c-2.2 0-4.2.8-5.7 2.2L3.5 6.2A6.4 6.4 0 0 1 8 4.4c1.7 0 3.3.7 4.5 1.8l1.2-1.2A8 8 0 0 0 8 2.8Z" />
          </svg>
          <span className="text-[13px] font-medium">100%</span>
          {/* battery */}
          <span className="ml-0.5 flex h-[13px] w-[24px] items-center rounded-[4px] border border-white/40 p-[1.5px]">
            <span className="h-full w-full rounded-[2px] bg-white/90" />
          </span>
        </div>
      )}
    </div>
  );
}

export default function LockScreen({ unlocked, onUnlock }) {
  const now = useNow();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 16,
    });
  };

  // Unlock triggers: click, wheel, swipe up, Enter, Space
  const handlers = unlocked
    ? {}
    : {
        onClick: onUnlock,
        onWheel: onUnlock,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') onUnlock();
        },
      };

  // Swipe up
  const touchStart = { y: 0 };
  const touchHandlers = unlocked
    ? {}
    : {
        onTouchStart: (e) => {
          touchStart.y = e.touches[0].clientY;
        },
        onTouchEnd: (e) => {
          if (touchStart.y - e.changedTouches[0].clientY > 40) onUnlock();
        },
      };

  return (
    <IpadFrame wide>
      <div
        className="lock-screen-stage relative aspect-[4/3] select-none sm:aspect-[16/10]"
        tabIndex={unlocked ? -1 : 0}
        role="button"
        aria-label="Unlock portfolio"
        {...handlers}
        {...touchHandlers}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      >
        <StatusBar />

        {/* Clock floats above the wallpaper with subtle pointer parallax. */}
        <motion.div
          className="lock-clock absolute left-[6%] top-[24%] z-10 flex flex-col items-start text-left"
          animate={
            unlocked
              ? { y: -60, opacity: 0 }
              : { y: 0, opacity: 1 }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative flex flex-col items-start text-left"
            animate={{ x: pointer.x, y: pointer.y }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.6 }}
          >
            <p className="lock-date text-[20px] font-semibold tracking-wide text-white sm:text-[22px]">
              {formatClockDate(now)}
            </p>
            <p
              className="lock-time relative z-0 mt-1 font-bold leading-none tracking-tight text-white"
              style={{
                fontSize: 'clamp(70px, 10vw, 132px)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {formatTime(now)}
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom widget stack */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-[6%] pb-5"
          animate={unlocked ? { y: 40, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <motion.span
            className="lock-swipe-indicator text-white/70"
            animate={{ y: [0, 4, 0], opacity: [0.38, 0.8, 0.38] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="m6 14 6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
          <p className="lock-hint text-[13px] text-white/45">
            {'ontouchstart' in window ? 'Swipe up to unlock' : 'Scroll or click to unlock'}
          </p>
          {/* Home indicator */}
          <span
            aria-hidden
            className="lock-home-indicator h-[5px] w-32 rounded-full bg-white/85"
          />
        </motion.div>
      </div>
    </IpadFrame>
  );
}
