# Project memory

## Product intent & audience

- Personal portfolio for Akash M styled as an interactive iPad/iPhone OS experience (lock screen → home screen → app pages); Vite + React (JSX, Tailwind, lucide-react per `.bolt/prompt`).
- Audience: recruiters/hiring managers for entry-level Software Developer roles; "Open to work" is a key message.
- Phases 1–3 complete (lock screen, home screen, routed app pages + transitions). Remaining: polish, SEO, deploy.

## Brand personality & voice

- Playful, premium, tech-showcase feel; OS metaphor as gimmick ("Your Project" icon with "?" links to /hire-me).
- First-person friendly copy ("Hi, I'm Akash 👋"); bilingual context (Tamil, English).
- Green "Open to work" status signals availability throughout.

## Visual design & UX direction

- Dark wallpaper with soft violet/purple cloud glow; glassmorphism widgets; white primary / grey secondary text.
- Icon system: inline SVGs on 1024×1024 viewBox, rounded-square mask (~22.37% radius), top inner highlight, soft drop shadow; per-app gradients (Grad Alumni Chat violet #3b1fa8→#8a1cff; KAEYASKEE #1c1c1e→#ff2d55).
- Lock screen: ~140px tabular-numeral clock, portrait stencil overlapping digits; parallax max ±8px across lock + home states.
- Transitions: unlock = translate-up + fade with blur/scale (~600ms); app open/close = shared-element zoom from/to icon; staggered entrance after unlock.
- Home screen: wider left column (notes card), narrower activity column (rings, screen-time chart), three-column app grid; five-icon unlabeled dock with macOS magnify hover; icon hover lift + press-down feedback; external links open in new context.
- App pages: shared iPad-style shell; close via Escape, swipe-down, close button, home indicator; project buttons, live preview frames, tech chips, education timeline, resume preview, glass copy-to-clipboard notifications, social links.
- Routes: /grad-alumni-chat, /kaeyaskee, /skills, /education, /resume, /about, /hire-me.
- Responsive: landscape iPad frame on desktop, portrait iPhone frame below ~768px.
- Accessibility: real buttons/links, focus rings, keyboard nav, aria-labels, prefers-reduced-motion, ≥4.5:1 contrast on glass.
- Performance: Lighthouse ≥90 mobile, lazy routes/iframes, no layout shift.

## Decisions, constraints & rationale

- Colour/background tokens locked; changes require explicit user approval. User reference images guide layout when given.
- Mail dock icon: clicking shows a glass notification toast displaying the email address rather than opening a mail link directly.
- Facts limited strictly to user-provided content; unknowns stay as marked placeholders in `src/data.js` (activity/screen-time stats are TODO).
- Portrait assets auto-use `/public/subject.png` (+ `subject-top.png`) when present; silhouette fallback otherwise.
- Resume: `/public/Akash_Resume.pdf` is now mounted and wired to the Resume page's embedded preview and Download button.
- Content centralized in `src/data.js`; colour tokens in one CSS-variable block at top of stylesheet.
- Deployment: Vercel with SPA rewrite in vercel.json; README to cover data.js editing, stencil creation, stats updates, deploy steps.

## Open questions & assumptions

- Portrait files (`subject.png`, `subject-top.png`) not yet mounted; UI picks them up automatically once placed.
- Real stats for activity/screen-time widgets pending user update.
- Education details (CGPA, dates) and remaining contact details to be confirmed as non-placeholder.
- Favicon/canonical domain URL not yet specified.
- Icon artwork quality may need further user review after rework.