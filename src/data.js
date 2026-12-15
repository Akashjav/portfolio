// ============================================================
// ALL EDITABLE CONTENT LIVES HERE — edit this file, not the UI code
// ============================================================

export const profile = {
  name: 'Akash M',
  role: 'Final-year CSE student · Aspiring Software Developer',
  email: 'akashkma2005@gmail.com',
  phone: '+91 6369709035',
  github: 'https://github.com/Akashjav',
  linkedin: 'https://www.linkedin.com/in/akash-m-852840374/',
  instagram: 'https://www.instagram.com/_im_akash_05_?cnvx=OWtvbTVxenF6NTk2&utm_source=qr',
  location: 'Coimbatore, India',
  summary:
    'Final-year Computer Science Engineering student with hands-on experience in full-stack web development using Java, React.js, FastAPI and PostgreSQL. Skilled in developing responsive web applications, implementing REST APIs, user authentication and e-commerce features. Seeking an entry-level Software Developer role to contribute to real-world projects and grow as a developer.',
};

export const about = {
  bio: 'I’m a final-year Computer Science Engineering student in Coimbatore, building responsive full-stack web apps with React, FastAPI and Supabase. I enjoy connecting a thoughtful interface to the systems behind it, from APIs and authentication to checkout flows and admin tools.',
  openTo: 'Looking for entry-level Software Developer opportunities',
};

export const education = [
  {
    degree: 'B.E. Computer Science & Engineering',
    school: 'Hindusthan College of Engineering and Technology',
    place: 'Coimbatore',
    period: '2023 – 2027',
    score: 'CGPA 8.4',
  },
  {
    degree: 'HSC (Higher Secondary)',
    school: 'M.A.M Matric Hr Sec School',
    place: 'Mettur',
    period: '2021 – 2022',
    score: '87%',
  },
  {
    degree: 'SSLC (Secondary School)',
    school: 'M.A.M Matric Hr Sec School',
    place: 'Mettur',
    period: '2019 – 2020',
    score: '78%',
  },
];

export const skills = [
  { group: 'Programming', items: ['Java'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js (basics)'] },
  { group: 'Backend', items: ['FastAPI', 'REST APIs'] },
  { group: 'Database', items: ['PostgreSQL', 'Supabase'] },
  { group: 'Soft skills', items: ['Leadership', 'Adaptability', 'Decision Making', 'Communication'] },
  { group: 'Languages', items: ['Tamil', 'English'] },
];

export const projects = {
  'grad-alumni-chat': {
    title: 'Grad Alumni Chat',
    type: 'Web App',
    tagline: 'Connecting students with alumni',
    period: 'Nov 2025 – Jan 2026',
    description:
      'Responsive web app connecting students with alumni, built with React and FastAPI. UIs designed in Figma. Chat functionality, authentication and REST APIs. Selected among the Top 500 teams in Niral Thiruvizha.',
    live: 'https://frontend-grad.vercel.app/',
    liveLabel: 'frontend-grad.vercel.app',
    github: 'https://github.com/Akashjav',
    tech: ['React', 'FastAPI', 'REST APIs', 'Figma', 'PostgreSQL'],
    highlights: [
      'Responsive web app connecting students with alumni',
      'UIs designed in Figma',
      'Chat functionality, authentication and REST APIs',
      'Selected among the Top 500 teams in Niral Thiruvizha',
    ],
  },
  kaeyaskee: {
    title: 'KAEYASKEE',
    type: 'E-Commerce Web App',
    tagline: 'RC cars and toys store',
    period: 'Jun 2026 – Aug 2026',
    description:
      'Responsive full-stack store for RC cars and toys using React.js and Tailwind CSS. Product browsing, cart, wishlist, authentication and checkout with Razorpay. Admin dashboard for products, orders, customers and inventory. Supabase for backend data.',
    live: 'https://kaeyaskee.com',
    liveLabel: 'kaeyaskee.com',
    github: 'https://github.com/Akashjav',
    tech: ['React.js', 'Tailwind CSS', 'Razorpay', 'Supabase', 'Admin dashboard'],
    highlights: [
      'Product browsing, cart, wishlist and authentication',
      'Checkout integrated with Razorpay',
      'Admin dashboard for products, orders, customers and inventory',
      'Supabase for backend data',
    ],
  },
};

// ============================================================
// TODO: Placeholder stats copied from the reference — UPDATE THESE
// with your real numbers before going live.
// ============================================================
export const activityStats = {
  title: 'THIS WEEK',
  // TODO: replace with real release counts
  ship: { value: 4, goal: 4, label: 'releases' },
  // TODO: replace with real contribution counts
  code: { value: 168, goal: 600, label: 'contribs' },
  // TODO: replace with real install counts
  grow: { value: 194, goal: 100, label: 'installs' },
};

// TODO: replace with your real screen-time numbers
export const screenTime = {
  dailyAverage: '8h 58m',
  days: [
    // reference bar heights (0–1) — replace with real data
    { day: 'W', height: 0.72 },
    { day: 'T', height: 0.95 },
    { day: 'F', height: 0.55 },
    { day: 'S', height: 0.4 },
    { day: 'S', height: 0.62 },
    { day: 'M', height: 0.85 },
    { day: 'T', height: 0.78 },
  ],
  breakdown: [
    { app: 'VS Code', time: '3h 34m' },
    { app: 'Claude Code', time: '3h 7m' },
    { app: 'Figma', time: '46m' },
  ],
};

export const statusLine = {
  appTitle: 'Akash M. — Beyond the Code',
  status: 'Open to work',
  timeAgo: '2d',
  steps: ['Learn', 'Build', 'Ship', 'Hire'],
};
