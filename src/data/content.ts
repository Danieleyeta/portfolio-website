import meetingCopilot from '../assets/projects/meeting-copilot.svg';
import northstar from '../assets/projects/northstar.svg';
import estate from '../assets/projects/estate-access.svg';
import hr from '../assets/projects/hr-operations.svg';
import gallery from '../assets/projects/story-gallery.svg';
import churchLive from '../assets/projects/church-live.svg';
import current from '../assets/projects/current.svg';
import clipIt from '../assets/projects/clipit.svg';
import fraud from '../assets/projects/fraud.svg';
import career from '../assets/projects/career.svg';

export interface Project {
  preview?: { src: string; alt: string };
  title: string;
  summary: string;
  techStack: string[];
  videoSrc?: string;
  category?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projectsData: Project[] = [
  {
    title: 'Meeting Copilot',
    preview: { src: meetingCopilot, alt: 'Audio waveform and a meeting question answered with a citation to the project timeline' },
    summary: 'Transcribes meetings, picks out questions and suggests answers with citations from workspace documents.',
    techStack: ['Electron', 'React', 'ASP.NET Core', 'Azure Speech', 'pgvector'],
    category: 'Desktop / AI',
  },
  {
    title: 'Northstar',
    preview: { src: northstar, alt: 'Ranked opportunities with example CV match scores for roles and a fellowship' },
    summary: 'Ranks jobs, internships and funding opportunities against a CV, then helps applicants prepare documents and track follow-ups.',
    techStack: ['React', 'TypeScript', 'Vite', 'Supabase'],
    category: 'AI / Automation',
  },
  {
    title: 'Estate Visitor Access',
    preview: { src: estate, alt: 'A single-entry visitor pass verified at the gate and awaiting admission' },
    summary: 'A demo where residents issue visitor passes and approve unexpected guests while gate staff verify arrivals and record departures.',
    techStack: ['React', 'TypeScript', 'ASP.NET Core', 'PostgreSQL'],
    category: 'Progressive web app',
  },
  {
    title: 'HR Operations Suite',
    preview: { src: hr, alt: 'New hire checklist with two steps complete and induction still to schedule' },
    summary: 'A role-based demo covering hiring, onboarding and leave requests from the perspectives of employees, managers and HR staff.',
    techStack: ['React', 'Fluent UI', 'ASP.NET Core', 'SQL Server'],
    category: 'Full-Stack',
  },
  {
    title: 'Private Story Gallery',
    preview: { src: gallery, alt: 'Illustrated sunset photographs and an audio recording in a private collection' },
    summary: 'A multimedia story site that checks visitor access before serving each photo, video or audio recording.',
    techStack: ['HTML', 'JavaScript', 'Cloudflare Workers'],
    category: 'Web',
  },
  {
    title: 'Church Live Assistant',
    preview: { src: churchLive, alt: 'A spoken verse matched to Psalm 23, ready for an operator to review before projection' },
    summary: 'A Windows prototype that listens offline for Bible verses and song lyrics. An operator reviews each match before it appears on screen, and the choir can follow along on their phones.',
    techStack: ['Electron', 'TypeScript', 'Node.js', 'sherpa-onnx'],
    category: 'Desktop / AI',
    githubUrl: 'https://github.com/Danieleyeta/church-live-assistant',
  },
  {
    title: 'Current',
    preview: { src: current, alt: 'Illustrated Current briefing with a satellite story and a list of the latest technology news' },
    summary: 'Current turns technology news into short, illustrated briefings. Readers can follow topics, save stories and explore what changed and why it matters.',
    techStack: ['React', 'TypeScript', 'Vite', 'Express', 'PostgreSQL'],
    category: 'Full-Stack',
    liveUrl: 'https://current-brief-de.vercel.app/',
  },
  {
    title: 'ClipIt',
    preview: { src: clipIt, alt: 'Illustration of a sunset video with a selected clip on the editing timeline' },
    summary: 'A robust video clipping platform featuring a customized backend and frontend ecosystem for seamless media management and content creation at scale.',
    techStack: ['Python', 'React', 'TypeScript', 'AI Integration', 'FFmpeg'],
    videoSrc: 'https://www.w3schools.com/html/mov_bbb.mp4',
    category: 'Full-Stack',
  },
  {
    title: 'Fraud Detection Dashboard',
    preview: { src: fraud, alt: 'Illustrated transaction chart with an unusual spike and a payment flagged for review' },
    summary: 'AI-powered profile analytics and investigation dashboard with real-time transaction review, approve/block actions, client blacklisting, and an integrated LLM-based investigative chat.',
    techStack: ['Next.js', 'TypeScript', 'Azure SWA', 'AI Chat', 'Tailwind CSS'],
    category: 'Full-Stack',
    githubUrl: 'https://github.com/Danieleyeta/fraud-detention-frontend',
  },
  {
    title: 'CareerCrafter AI',
    preview: { src: career, alt: 'Example CV and matching cover letter tailored to a product design role' },
    summary: 'An AI-powered application that generates professional CVs and cover letters from user input, leveraging the Gemini API for intelligent content generation.',
    techStack: ['React', 'TypeScript', 'Gemini AI', 'Vite'],
    category: 'AI / Automation',
    githubUrl: 'https://github.com/Danieleyeta/careercrafter-AI',
  },
  {
    title: 'GreatKart',
    summary: 'Full-featured e-commerce platform with user accounts, product catalog, category management, and a complete shopping experience built on Django.',
    techStack: ['Python', 'Django', 'JavaScript', 'CSS'],
    category: 'Full-Stack',
    githubUrl: 'https://github.com/Danieleyeta/greatkart-djando',
  },
  {
    title: 'Ecobank Frontend',
    summary: 'Modern banking frontend application built as a demonstration of enterprise-grade fintech UI, with clean architecture and optimized backend integration patterns.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Frontend',
    githubUrl: 'https://github.com/Danieleyeta/demo-frontend-eco',
  },
  {
    title: 'X (Twitter) AI Thread Auto-Poster',
    summary: 'Fully automated n8n workflow that discovers trending tech/AI news daily, generates 5-tweet threads via Groq AI, sends an approval email before posting, and schedules tweets at peak engagement times.',
    techStack: ['n8n', 'Groq AI', 'Tavily', 'Twitter API', 'Gmail'],
    category: 'AI / Automation',
    githubUrl: 'https://github.com/Danieleyeta/twitter-x-auto-poster',
  },
  {
    title: 'LinkedIn AI Content Creator',
    summary: 'End-to-end LinkedIn automation that finds trending AI topics, generates posts and infographics via AI, routes them through an email approval gate, and publishes at peak engagement windows, all without manual intervention.',
    techStack: ['n8n', 'Groq AI', 'Tavily', 'LinkedIn API', 'Google Sheets'],
    category: 'AI / Automation',
    githubUrl: 'https://github.com/Danieleyeta/linkedin-content-creator',
  },
  {
    title: 'MarketBook',
    summary: 'A React + TypeScript marketplace application with a Dockerised full-stack setup, covering both frontend and backend services with clean component architecture.',
    techStack: ['React', 'TypeScript', 'Vite', 'Docker', 'Node.js'],
    category: 'Full-Stack',
    githubUrl: 'https://github.com/Danieleyeta/MarketBook',
  },
];

export const aboutData = {
  name: 'Eyeta Daniel',
  role: 'Software Developer & AI Engineer',
  bio: "I'm Eyeta Daniel a software developer and AI engineer who builds things that work at scale. I care deeply about clean code, fast systems, and experiences that feel effortless. From cloud-native backends to intelligent automation pipelines, I bring the full stack to the table.",
  detailedBio: 'I specialize in building robust cloud infrastructure, full-stack applications, and AI integrations. With a strong focus on clean code and user-centric design, I transform complex technical challenges into seamless, automated digital experiences.',
  stats: [
    { value: '3+', label: 'Years Experience' },
    { value: '15+', label: 'Projects Delivered' },
    { value: '10+', label: 'Technologies' },
    { value: '100%', label: 'Commitment' },
  ],
  expertise: [
    { label: 'Full-Stack Development', desc: 'React, TypeScript, .NET, and Python for end-to-end web applications.' },
    { label: 'Cloud Infrastructure', desc: 'Scalable, reliable cloud architectures and DevOps pipelines.' },
    { label: 'AI Engineering', desc: 'LLM integrations, intelligent agents, and AI-powered features.' },
    { label: 'Workflow Automation', desc: 'n8n, bots, and custom automation pipelines to eliminate toil.' },
  ],
};
