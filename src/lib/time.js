import { useEffect, useState } from 'react';

export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

const pad = (n) => String(n).padStart(2, '0');

export function formatTime(d) {
  let h = d.getHours() % 12;
  if (h === 0) h = 12;
  return `${h}:${pad(d.getMinutes())}`;
}

export function formatDateLong(d) {
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function formatClockDate(d) {
  return `${formatDateLong(d)}`;
}
