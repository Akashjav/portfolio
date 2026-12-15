import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { storyScenes } from '@/storyData.js';
import '@/components/StoryWidget.css';

const SCENE_DURATION = 4500;
const CROSSFADE_DURATION = 600;

export default function StoryWidget() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const fadeRef = useRef(null);
  const lastTickRef = useRef(null);
  const elapsedRef = useRef(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(() => !reduceMotion);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => document.visibilityState !== 'hidden');
  const scene = storyScenes[sceneIndex];
  const isPlaying = playing && visible && tabVisible;

  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setTabVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying || (scene.type === 'video' && !scene.placeholderVideo)) {
      lastTickRef.current = null;
      return undefined;
    }
    lastTickRef.current = performance.now();
    timerRef.current = window.setInterval(() => {
      const now = performance.now();
      const delta = lastTickRef.current === null ? 0 : now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;
      if (elapsedRef.current >= SCENE_DURATION) {
        setPreviousIndex(sceneIndex);
        setSceneIndex((current) => (current + 1) % storyScenes.length);
        elapsedRef.current = 0;
        setElapsed(0);
      } else {
        setElapsed(elapsedRef.current);
      }
    }, 50);
    return () => window.clearInterval(timerRef.current);
  }, [isPlaying, scene.type, sceneIndex]);

  useEffect(() => {
    if (previousIndex === null) return undefined;
    fadeRef.current = window.setTimeout(() => setPreviousIndex(null), CROSSFADE_DURATION);
    return () => window.clearTimeout(fadeRef.current);
  }, [previousIndex]);

  useEffect(() => {
    const next = storyScenes[(sceneIndex + 1) % storyScenes.length];
    if (next.type === 'video' && !next.placeholderVideo && !next.poster) return undefined;
    const image = new Image();
    image.src = next.type === 'video' && !next.placeholderVideo ? next.poster : next.tall;
    return () => { image.onload = null; };
  }, [sceneIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (isPlaying) video.play().catch(() => setPlaying(false));
    else video.pause();
    return () => video.pause();
  }, [isPlaying, sceneIndex]);

  const goTo = useCallback((offset) => {
    setPreviousIndex(sceneIndex);
    setSceneIndex((current) => (current + offset + storyScenes.length) % storyScenes.length);
    elapsedRef.current = 0;
    setElapsed(0);
  }, [sceneIndex]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(-1);
    }
  };

  const mediaFor = (item, index, active) => {
    const source = item.tall;
    const className = `story-media${active ? ' is-active' : ' is-outgoing'}${active && !isPlaying ? ' is-paused' : ''}${reduceMotion ? ' is-reduced-motion' : ''}`;
    if (item.type === 'video' && item.placeholderVideo) {
      return <img key={item.id} className={`${className} story-placeholder-video`} src={source} alt={active ? item.alt : ''} aria-hidden={!active} draggable="false" />;
    }
    if (item.type === 'video') {
      return <video key={item.id} ref={active ? videoRef : null} className={className} src={source} poster={item.poster} muted playsInline preload={active ? 'auto' : 'none'} onLoadedMetadata={active ? (event) => { if (elapsedRef.current > 0) event.currentTarget.currentTime = elapsedRef.current / 1000; } : undefined} onTimeUpdate={active ? (event) => { if (Number.isFinite(event.currentTarget.duration)) { elapsedRef.current = event.currentTarget.currentTime * 1000; setElapsed(elapsedRef.current); } } : undefined} onEnded={active ? () => goTo(1) : undefined} aria-label={item.alt} aria-hidden={!active} />;
    }
    return <img key={item.id} className={className} src={source} alt={active ? item.alt : ''} aria-hidden={!active} draggable="false" fetchpriority={index === sceneIndex ? 'high' : 'auto'} />;
  };

  const handleTap = (event) => {
    if (event.target.closest('button')) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    goTo(event.clientX - bounds.left >= bounds.width / 2 ? 1 : -1);
  };

  const content = (
    <section
      ref={cardRef}
      className={`story-widget${reduceMotion ? ' story-reduced-motion' : ''}`}
      role="region"
      aria-label="My Story"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={handleTap}
    >
      <div className="story-media-stack">
        {previousIndex !== null && mediaFor(storyScenes[previousIndex], previousIndex, false)}
        {mediaFor(scene, sceneIndex, true)}
        <div className="story-copy-fade" />
      </div>

      <div className="story-progress" role="group" aria-label={`Scene ${sceneIndex + 1} of ${storyScenes.length}`}>
        {storyScenes.map((item, index) => (
          <span className="story-progress-track" key={item.id}>
            <span className="story-progress-fill" style={{ width: `${index < sceneIndex ? 100 : index === sceneIndex ? Math.min(elapsed / SCENE_DURATION * 100, 100) : 0}%` }} />
          </span>
        ))}
      </div>

      <div className="story-controls">
        <button type="button" className="story-control-button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause story' : 'Play story'}>
          {playing ? <Pause size={15} fill="currentColor" aria-hidden="true" /> : <Play size={15} fill="currentColor" aria-hidden="true" />}
        </button>
      </div>

      <div className="story-caption" aria-live="polite" aria-atomic="true">
        <h2>{scene.title}</h2>
        <p>{scene.caption}</p>
      </div>
      <span className="sr-only" aria-live="polite">{playing ? 'Story playing' : 'Story paused'}</span>
    </section>
  );

  return <div className="story-widget-slot min-h-0">{content}</div>;
}
