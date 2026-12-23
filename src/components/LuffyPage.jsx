import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Brain, Check, Github, Mic, RotateCcw, Volume2 } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { IconArtwork } from '@/components/HomeWidgets';
import './LuffyPage.css';

const turns = [
  { user: 'Oi Luffy, open Chrome', reply: 'Opening Chrome.', state: 'Thinking' },
  { user: 'Remember my birthday is June 5', reply: "Got it, I'll remember that.", state: 'Listening' },
  { user: 'Innaiku enna tasks irukku?', reply: 'You have 2 tasks today: finish the portfolio and practise interview questions.', state: 'Listening' },
  { user: 'Close VS Code', reply: 'Are you sure you want to close VS Code? Say yes or no.', state: 'Thinking' },
];

const steps = [
  { icon: Mic, title: 'Mic', detail: 'Voice input' },
  { icon: Volume2, title: 'Whisper', detail: 'Speech to text' },
  { icon: Brain, title: 'LLM agent', detail: '+ RAG memory' },
  { icon: Bot, title: 'Piper', detail: 'Voice output' },
  { icon: Volume2, title: 'Speaker', detail: 'Response' },
];

export default function LuffyPage() {
  const [tab, setTab] = useState('demo');
  const [turnIndex, setTurnIndex] = useState(0);
  const [visibleReply, setVisibleReply] = useState('');
  const [phase, setPhase] = useState('sleeping');
  const [run, setRun] = useState(0);
  const reduceMotion = useReducedMotion();
  const previewRef = useRef(null);
  const videoRef = useRef(null);
  const tabsRef = useRef([]);

  useEffect(() => {
    if (reduceMotion) {
      setTurnIndex(turns.length - 1);
      setVisibleReply('all');
      setPhase('sleeping');
      return undefined;
    }
    let timeout;
    let charIndex = 0;
    const play = () => {
      if (document.hidden) { timeout = window.setTimeout(play, 500); return; }
      const turn = turns[turnIndex];
      setVisibleReply('');
      setPhase('listening');
      timeout = window.setTimeout(() => {
        setPhase('thinking');
        timeout = window.setTimeout(() => {
          setPhase('speaking');
          const type = () => {
            charIndex += 1;
            setVisibleReply(turn.reply.slice(0, charIndex));
            if (charIndex < turn.reply.length) timeout = window.setTimeout(type, 24);
            else timeout = window.setTimeout(() => {
              setTurnIndex((current) => (current + 1) % turns.length);
            }, 1750);
          };
          type();
        }, 700);
      }, 500);
    };
    play();
    return () => window.clearTimeout(timeout);
  }, [turnIndex, run, reduceMotion]);

  const showDemo = () => {
    setTab('demo');
    window.setTimeout(() => {
      previewRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      if (!reduceMotion) videoRef.current?.play().catch(() => {});
    }, 0);
  };

  const onTabKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : event.key === 'ArrowRight' ? (tab === 'demo' ? 1 : 0) : (tab === 'demo' ? 1 : 0);
    const value = next === 0 ? 'demo' : 'try';
    setTab(value);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="luffy-page mx-auto max-w-4xl">
      <header className="luffy-heading">
        <span className="app-icon-mask luffy-icon-tile"><IconArtwork kind="luffy" /></span>
        <div className="min-w-0 flex-1">
          <p className="luffy-eyebrow">PROJECT APP</p>
          <h1>LUFFY</h1>
          <p className="luffy-subtitle">Offline voice AI desktop assistant</p>
        </div>
        <span className="luffy-chip">Desktop App · Windows</span>
      </header>

      <div className="luffy-actions">
        <button type="button" className="luffy-primary" onClick={showDemo}>Watch demo <ArrowDown size={14} aria-hidden="true" /></button>
        <a href="https://github.com/Akashjav/luffy" target="_blank" rel="noopener noreferrer" className="luffy-secondary" aria-label="Open LUFFY on GitHub in a new tab">GitHub <Github size={14} aria-hidden="true" /><ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>

      <section className="luffy-preview" ref={previewRef} aria-label="LUFFY preview">
        <div className="luffy-tabs" role="tablist" aria-label="Choose LUFFY preview" onKeyDown={onTabKeyDown}>
          <button ref={(node) => { tabsRef.current[0] = node; }} type="button" role="tab" aria-selected={tab === 'demo'} aria-controls="luffy-demo-panel" id="luffy-demo-tab" tabIndex={tab === 'demo' ? 0 : -1} className={tab === 'demo' ? 'is-active' : ''} onClick={() => setTab('demo')}>Demo video</button>
          <button ref={(node) => { tabsRef.current[1] = node; }} type="button" role="tab" aria-selected={tab === 'try'} aria-controls="luffy-try-panel" id="luffy-try-tab" tabIndex={tab === 'try' ? 0 : -1} className={tab === 'try' ? 'is-active' : ''} onClick={() => setTab('try')}>Try it</button>
        </div>
        {tab === 'demo' ? <div id="luffy-demo-panel" role="tabpanel" aria-labelledby="luffy-demo-tab" className="luffy-video-wrap">
          <video ref={videoRef} src="/luffy-demo.mp4" poster="/luffy-poster.jpg" muted loop playsInline controls preload="metadata" autoPlay={!reduceMotion} aria-label="LUFFY offline voice assistant demo video" />
        </div> : <div id="luffy-try-panel" role="tabpanel" aria-labelledby="luffy-try-tab" className="luffy-sim">
          <div className={`luffy-bubble state-${phase}`} aria-label={`LUFFY is ${phase}`}><img src="/luffy-icon.png" alt="" />{phase === 'speaking' && <span className="luffy-sound-ring" aria-hidden="true" />}</div>
          <span className={`luffy-state state-text-${phase}`}>{phase[0].toUpperCase() + phase.slice(1)}</span>
          <div className="luffy-chat-card" aria-live="polite">
            <p className="luffy-chat-brand"><span className="luffy-online-dot" /> LUFFY assistant</p>
            {reduceMotion ? turns.map((turn) => <div className="luffy-static-turn" key={turn.user}><div className="luffy-chat-line user"><span>You</span><p>{turn.user}</p></div><div className="luffy-chat-line assistant"><span>LUFFY</span><p>{turn.reply}</p></div></div>) : <><div className="luffy-chat-line user"><span>You</span><p>{turns[turnIndex].user}</p></div><div className="luffy-chat-line assistant"><span>LUFFY</span><p>{visibleReply || <i className="luffy-typing" aria-label="Typing"><b /><b /><b /></i>}</p></div></>}
            <button type="button" className="luffy-replay" onClick={() => { setTurnIndex(0); setVisibleReply(''); setPhase('sleeping'); setRun((value) => value + 1); }} aria-label="Replay LUFFY demo conversation"><RotateCcw size={13} aria-hidden="true" /> Replay</button>
          </div>
        </div>}
      </section>

      <section className="luffy-stats" aria-label="Project stats">
        {[['100%', 'offline'], ['~1 s', 'replies'], ['15', 'AI tools'], ['6 GB', 'GPU']].map(([value, caption]) => <div className="luffy-stat" key={caption}><strong>{value}</strong><span>{caption}</span></div>)}
      </section>

      <section className="luffy-how">
        <h2>How it works</h2>
        <div className="luffy-flow" aria-label="Microphone to Whisper speech recognition, LLM agent with RAG memory, Piper voice, and speaker">
          {steps.map(({ icon: Icon, title, detail }, index) => <div className="luffy-flow-item" key={title}><div className="luffy-flow-card"><Icon size={19} aria-hidden="true" /><strong>{title}</strong><span>{detail}</span></div>{index < steps.length - 1 && <ArrowRight className="luffy-flow-arrow" size={16} aria-hidden="true" />}</div>)}
        </div>
      </section>

      <div className="luffy-details">
        <section>
          <h2>About the project</h2>
          <ul className="luffy-highlights">
            <li><Check aria-hidden="true" />Offline voice AI assistant with an “Oi Luffy” wake word, running fully on a laptop GPU</li>
            <li><Check aria-hidden="true" />LLM agent with 15 tools and safety guardrails (allowlists, intent checks, voice confirmation)</li>
            <li><Check aria-hidden="true" />Long-term memory with RAG and Tamil–English (Tanglish) understanding</li>
            <li><Check aria-hidden="true" />Floating desktop app (React + Electron) on a FastAPI WebSocket backend, ~1 s replies</li>
          </ul>
        </section>
        <section className="luffy-built"><h2>Built with</h2><div className="luffy-tech">{['Python', 'Ollama', 'Whisper', 'RAG', 'FastAPI', 'React', 'Electron'].map((tech) => <span key={tech}>{tech}</span>)}</div><p>Dec 2026</p></section>
      </div>
    </div>
  );
}
