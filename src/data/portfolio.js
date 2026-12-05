export const QUICK_LINKS = [
  { label: 'GitHub', href: 'https://github.com/anshukumar' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/anshukumar' },
  { label: 'Resume', href: '#resume' },
];

export const SKILLS = [
  {
    category: 'LANGUAGES',
    items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'SQL'],
  },
  {
    category: 'FRONTEND',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5 / CSS3', 'Framer Motion'],
  },
  {
    category: 'BACKEND',
    items: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'WebSockets'],
  },
  {
    category: 'DATABASES',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Vector Stores'],
  },
  {
    category: 'AI / ML',
    items: ['PyTorch', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'LangChain', 'Whisper'],
  },
  {
    category: 'TOOLS & CLOUD',
    items: ['Git', 'Docker', 'Linux', 'AWS', 'Vercel'],
  },
];

export const PROJECT_CATEGORIES = ['All Projects', 'ML', 'Web Development', 'Others'];

export const PROJECTS = [
  {
    id: 'fluento',
    title: 'Fluento',
    year: '2024',
    category: 'ML',
    summary:
      'Real-time speech fluency and pronunciation coach powered by acoustic analysis and conversational AI.',
    description:
      'Fluento listens to spoken English in real time, evaluates pacing, filler-word frequency, and phoneme clarity, and delivers calm, actionable feedback without interrupting natural thought.',
    tags: ['python', 'fastapi', 'whisper', 'react'],
    github: 'https://github.com/anshukumar/fluento',
  },
  {
    id: 'wastewise',
    title: 'WasteWise',
    year: '2024',
    category: 'ML',
    summary:
      'Computer-vision waste classification and municipal sorting assistant built for edge deployment.',
    description:
      'Trained on custom multi-class waste imagery, WasteWise identifies recyclable, organic, and hazardous items at low latency and pairs with a lightweight analytics dashboard for collection routes.',
    tags: ['pytorch', 'opencv', 'fastapi', 'tailwind'],
    github: 'https://github.com/anshukumar/wastewise',
  },
  {
    id: 'process-performance-analyzer',
    title: 'Process Performance Analyzer',
    year: '2024',
    category: 'Web Development',
    summary:
      'Lightweight system telemetry and bottleneck inspector for local and containerized workloads.',
    description:
      'Captures CPU, memory, and I/O traces over time, surfacing anomalous spikes and thread contention in a quiet, high-contrast timeline interface.',
    tags: ['typescript', 'react', 'node.js', 'websockets'],
    github: 'https://github.com/anshukumar/process-performance-analyzer',
  },
  {
    id: 'gesture-flow',
    title: 'Gesture Flow',
    year: '2023',
    category: 'ML',
    summary:
      'Touchless desktop navigation and presentation controller driven by webcam hand-landmark tracking.',
    description:
      'Uses MediaPipe hand landmarks and temporal smoothing to map natural hand gestures to OS-level shortcuts, window switching, and slide controls with minimal CPU overhead.',
    tags: ['python', 'mediapipe', 'opencv'],
    github: 'https://github.com/anshukumar/gesture-flow',
  },
  {
    id: 'revive',
    title: 'Revive',
    year: '2023',
    category: 'Web Development',
    summary:
      'Minimalist habit and recovery tracker designed around calm daily check-ins and streak resilience.',
    description:
      'Built to replace noisy gamified trackers with an ink-on-paper journal feel, featuring keyboard-first logging, weekly reflection prompts, and offline-first local storage.',
    tags: ['react', 'tailwind', 'indexeddb'],
    github: 'https://github.com/anshukumar/revive',
  },
  {
    id: 'decibel-detect',
    title: 'Decibel Detect',
    year: '2023',
    category: 'Others',
    summary:
      'Ambient noise-level monitor and acoustic threshold alerter for quiet study and studio spaces.',
    description:
      'Samples microphone RMS levels in the browser via the Web Audio API, plots rolling decibel curves, and gently flags sustained noise above configurable thresholds.',
    tags: ['javascript', 'web-audio-api', 'canvas'],
    github: 'https://github.com/anshukumar/decibel-detect',
  },
];

export const CURRENTLY_READING = {
  title: "Don't Sweat the Small Stuff",
  author: 'Richard Carlson',
  note: 'A quiet reminder to slow down, let minor friction pass, and focus energy on what actually compounds.',
};

export const READING_LOG_COUNT = 26;

export const LATEST_READS = [
  {
    id: 'men-without-women',
    title: 'Men Without Women',
    author: 'Haruki Murakami',
    year: '2014',
    tone: 'obsidian',
  },
  {
    id: 'king-of-sloth',
    title: 'King of Sloth',
    author: 'Ana Huang',
    year: '2024',
    tone: 'terracotta',
  },
  {
    id: 'the-metamorphosis',
    title: 'The Metamorphosis',
    author: 'Franz Kafka',
    year: '1915',
    tone: 'stone',
  },
];

export const SOCIAL_LINKS = [
  { label: 'X', href: 'https://x.com/itsanshu_me', key: 'x' },
  { label: 'GitHub', href: 'https://github.com/anshux-me', key: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anshuxme/', key: 'linkedin' },
  { label: 'Resume', href: 'https://drive.google.com/file/d/1OFy3VFIpjWa-ky3mz1nzCdw59-DDRQ_4/view?usp=drive_link', key: 'resume' },
  { label: 'Email', href: 'mailto:anshukr384@gmail.com', key: 'email' },
];
