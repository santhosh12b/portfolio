import manimaDesktop from '../assets/work/manima-desktop.webp';
import manimaMobile from '../assets/work/manima-mobile.webp';
import creamstackDesktop from '../assets/work/creamstack-desktop.webp';
import creamstackMobile from '../assets/work/creamstack-mobile.webp';
import mayonDesktop from '../assets/work/mayon-desktop.webp';
import mayonMobile from '../assets/work/mayon-mobile.webp';
import guberavasalDesktop from '../assets/work/guberavasal-desktop.webp';
import gvkkDesktop from '../assets/work/gvkk-desktop.webp';

export const PROFILE = {
  name: 'Santhosh G',
  first: 'Santhosh',
  role: 'UI/UX Designer',
  roleLong: 'UI/UX Designer · Automation Developer · Full Stack Developer',
  email: 'santhosh12b2020@gmail.com',
  phone: '+91 93602 63737',
  phoneHref: 'tel:+919360263737',
  whatsapp: 'https://wa.me/919360263737',
  github: 'https://github.com/santhosh12b',
  linkedin: 'https://www.linkedin.com/in/g-santhosh-',
  instagram: 'https://www.instagram.com/__san1hosh__?igsi=MWkzanB2MWd1Nzh2NQ==',
  about:
    "Hi, I'm Santhosh — a UI/UX Designer, Automation Developer and Full Stack Web Developer focused on building digital products that look great, work reliably and solve real business problems. My work sits at the intersection of design, development and automation: I design interfaces in Figma, build web applications, develop backend systems and create automated workflows that connect tools and services.",
};

export const TOOLS = [
  { name: 'Figma', role: 'UI design' },
  { name: 'n8n', role: 'Automation' },
  { name: 'React', role: 'Frontend' },
  { name: 'Laravel', role: 'Backend' },
  { name: 'Photoshop', role: 'Visuals' },
  { name: 'JavaScript', role: 'Web dev' },
];

export const EXPERIENCE = [
  {
    company: 'Pixoda',
    role: 'UI/UX Designer & Automation Developer',
    period: 'Current',
    points: [
      'Design responsive web & mobile interfaces, user flows and design systems.',
      'Backend automation & workflow infrastructure for the Creamstack product.',
      'n8n workflows, API / webhook integrations, CRM & WhatsApp automation.',
    ],
  },
  {
    company: 'RAIBS Infotech',
    role: 'Web Application Developer',
    period: 'Past',
    points: [
      'Built web apps with PHP, Laravel, MySQL, HTML, CSS and JavaScript.',
      'ERP, e-commerce, school, WhatsApp automation and complaint-management systems.',
    ],
  },
  {
    company: 'VDart',
    role: 'UI/UX Design Intern',
    period: 'Internship',
    points: ['Wireframes, mockups and interactive Figma prototypes alongside developers.'],
  },
];

export const SKILLS = [
  'Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'UX Research', 'n8n',
  'REST APIs', 'Webhooks', 'React', 'Next.js', 'Tailwind CSS', 'PHP', 'Laravel',
  'Node.js', 'Python', 'MySQL', 'MongoDB', 'Supabase', 'Git', 'Vercel', 'AI-Assisted Dev',
];

export const SKILL_GROUPS = [
  { title: 'UI/UX & Product', skills: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Design Systems', 'Responsive UI', 'UX Research', 'Canva', 'Photoshop'] },
  { title: 'Automation', skills: ['n8n', 'Workflow Automation', 'Webhooks', 'REST APIs', 'CRM Automation', 'Instantly', 'Google Workspace'] },
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Vite'] },
  { title: 'Backend & Data', skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Python', 'Flask', 'MySQL', 'MongoDB', 'SQLite', 'Supabase'] },
  { title: 'Tools & Deploy', skills: ['Git', 'GitHub', 'Hostinger', 'Vercel', 'cPanel', 'XAMPP', 'VS Code'] },
  { title: 'AI Development', skills: ['AI-Assisted Development', 'Vibe Coding', 'AI Prototyping', 'AI Debugging'] },
];

export const CONTENTS = [
  { n: '01', title: 'UI/UX', sub: 'Design', href: '#design' },
  { n: '02', title: 'Products &', sub: 'Projects', href: '#projects' },
  { n: '03', title: 'AI', sub: 'Automation', href: '#automation' },
  { n: '04', title: 'Services', sub: '& Skills', href: '#services' },
  { n: '05', title: "Let's", sub: 'Talk', href: '#contact' },
];

export const PROJECTS = [
  {
    title: 'Manima Mayapur',
    category: 'Website Design · Web Development · Booking System',
    description:
      'Designed and developed the Manima Mayapur website and booking system — the complete customer-facing experience and a structured booking workflow.',
    link: 'https://manimamayapur.com/',
    image: manimaDesktop,
    tags: ['UI/UX', 'Web Development', 'Booking System', 'Responsive'],
  },
  {
    title: 'Creamstack',
    category: 'Product Development · Backend Automation · AI Prospecting',
    description:
      'Backend automation, workflow integration, data processing and automation infrastructure for an intent-based prospecting product at Pixoda.',
    link: 'https://www.creamstack.io/',
    image: creamstackDesktop,
    tags: ['n8n', 'API', 'CRM', 'Workflow Automation'],
  },
  {
    title: 'Mayon Auto',
    category: 'UI/UX Design · E-commerce · Product Design',
    description:
      'Designed the Mayon Auto e-commerce experience and product-focused visual designs for automotive care products.',
    link: 'https://www.mayonauto.com/',
    image: mayonDesktop,
    tags: ['UI/UX', 'E-commerce', 'Visual Design'],
  },
  {
    title: 'Gubera Vasal',
    category: 'Website Design · Web Development · Real Estate',
    description:
      'Designed and developed a real-estate website for residential plots around Coimbatore, with layout listings filtered by region, type and budget, and a site-visit booking form.',
    link: 'https://www.guberavasal.com/',
    image: guberavasalDesktop,
    tags: ['UI/UX', 'Web Development', 'Real Estate', 'Lead Generation'],
  },
  {
    title: 'Gita Values for Kerala Kids',
    category: 'Website Design · Web Development · E-learning',
    description:
      'Designed and developed a playful learning platform that teaches children the Bhagavad Gita through lessons, videos and quizzes in English and Malayalam, with student registration and login.',
    link: 'https://gitavaluesforkeralakids.com/',
    image: gvkkDesktop,
    tags: ['UI/UX', 'Web Development', 'E-learning', 'Bilingual'],
  },
  {
    title: 'CRM & Lead Automation',
    category: 'Automation · CRM · API Integration',
    description:
      'Automation workflows connecting lead sources, CRM systems, Google Workspace, Sheets, APIs, webhooks and outreach platforms.',
    link: '',
    image: '', // drawn as a workflow illustration (no public site)
    tags: ['n8n', 'Google Sheets', 'Instantly', 'Webhooks'],
  },
];

export const DESIGN_CAPABILITIES = [
  'UI Design', 'UX Design', 'Wireframing', 'Prototyping', 'User Flows', 'Design Systems',
  'Responsive Design', 'Product Design', 'Visual Design', 'Landing Pages', 'Dashboards', 'Mobile UI', 'Web UI',
];

/** Real mobile screens of shipped work (captured from the live sites). */
export const DESIGN_VISUALS = [
  { title: 'Manima Mayapur', caption: 'Retreat booking · mobile', image: manimaMobile },
  { title: 'Mayon Auto', caption: 'E-commerce store · mobile', image: mayonMobile },
  { title: 'Creamstack', caption: 'SaaS landing · mobile', image: creamstackMobile },
];

export const DESIGN_PROCESS = [
  { step: 'Discover', text: 'Understand users, goals and the business problem.' },
  { step: 'Structure', text: 'User flows, information architecture and wireframes.' },
  { step: 'Design', text: 'High-fidelity UI built on a reusable design system.' },
  { step: 'Ship', text: 'Prototype, hand off and build it with developers.' },
];

export const AUTOMATION = [
  { title: 'Workflow Automation', items: ['n8n', 'Business workflows', 'Data processing', 'Conditional logic', 'Error handling'] },
  { title: 'API Automation', items: ['REST APIs', 'Webhooks', 'Authentication', 'Data mapping', 'Third-party integrations'] },
  { title: 'CRM Automation', items: ['Lead processing', 'CRM updates', 'Duplicate checking', 'Lead enrichment', 'Notifications'] },
  { title: 'Outreach Automation', items: ['Instantly', 'Lead workflows', 'Prospecting', 'Email workflows'] },
  { title: 'Google Workspace', items: ['Google Sheets', 'Google Drive', 'Automated data workflows'] },
  { title: 'WhatsApp Automation', items: ['WhatsApp API', 'Notifications', 'Customer communication'] },
];

/** Automation, AI and integration tools — rendered as logo tiles in the AI Automation chapter. */
export const AUTOMATION_TOOLS = [
  { group: 'Automation & Workflow', note: 'Visual workflows that run the business', wide: false, tools: ['n8n', 'Make.com', 'Zapier'] },
  {
    group: 'AI Platforms & APIs',
    note: 'LLMs, voice and image generation',
    wide: true,
    tools: ['Claude AI', 'Claude API', 'Google Gemini', 'OpenRouter', 'ElevenLabs', 'Stability AI', 'Sarvam AI'],
  },
  {
    group: 'Email, CRM & Communication',
    note: 'Where leads and customers actually live',
    wide: true,
    tools: ['Resend', 'Zoho Bigin', 'Google Sheets API', 'Twilio', 'WhatsApp API', 'Instagram Graph API'],
  },
  { group: 'Scraping & Outreach', note: 'Find, enrich and reach prospects', wide: false, tools: ['Apify', 'Lemlist', 'Instantly AI'] },
];

export const AI_DEV_TOOL = {
  name: 'MCP (Model Context Protocol)',
  note: 'Connecting AI agents to real tools and data — building MCP servers and integrations so assistants like Claude can act, not just answer.',
};

export const SERVICES = [
  { id: '01', title: 'UI/UX Design', text: 'Modern, intuitive, responsive interfaces for websites, apps, dashboards and digital products.' },
  { id: '02', title: 'Web Development', text: 'Responsive, scalable web applications with modern frontend and backend technologies.' },
  { id: '03', title: 'Automation', text: 'Automated workflows that eliminate repetitive tasks and connect business tools.' },
  { id: '04', title: 'API & Integration', text: 'Connecting apps, CRMs, APIs, webhooks, communication platforms and business systems.' },
  { id: '05', title: 'Product Design', text: 'From user flows and wireframes to polished, structured digital products.' },
  { id: '06', title: 'AI-Assisted Dev', text: 'AI-assisted workflows to prototype, build, debug and iterate products faster.' },
];
