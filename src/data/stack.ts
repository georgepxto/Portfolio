import type { Locale } from '../i18n/locales';

export interface StackGroup {
  label: string;
  items: string[];
}

export const stack: Record<Locale, StackGroup[]> = {
  pt: [
    { label: 'Linguagens', items: ['TypeScript', 'JavaScript', 'Python', 'Rust'] },
    { label: 'Front-end', items: ['React', 'Vite', 'React Router', 'Tailwind', 'HTML', 'CSS', 'PWA'] },
    { label: 'Back-end', items: ['Node.js', 'NestJS', 'Express', 'Hono'] },
    { label: 'Dados', items: ['MariaDB', 'MySQL', 'Supabase', 'Firebase', 'SQLite'] },
    { label: 'Infraestrutura', items: ['VPS', 'Hostinger Cloud', 'Vercel'] },
    { label: 'Integrações', items: ['Google Calendar', 'Telegram', 'WhatsApp'] },
    { label: 'Outros', items: ['Playwright', 'ffmpeg', 'Google TV', 'SEO local'] },
  ],
  en: [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Rust'] },
    { label: 'Front-end', items: ['React', 'Vite', 'React Router', 'Tailwind', 'HTML', 'CSS', 'PWA'] },
    { label: 'Back-end', items: ['Node.js', 'NestJS', 'Express', 'Hono'] },
    { label: 'Data', items: ['MariaDB', 'MySQL', 'Supabase', 'Firebase', 'SQLite'] },
    { label: 'Infrastructure', items: ['VPS', 'Hostinger Cloud', 'Vercel'] },
    { label: 'Integrations', items: ['Google Calendar', 'Telegram', 'WhatsApp'] },
    { label: 'Other', items: ['Playwright', 'ffmpeg', 'Google TV', 'Local SEO'] },
  ],
};

export const marquee = [
  'React',
  'Vite',
  'TypeScript',
  'NestJS',
  'Node',
  'Express',
  'MariaDB',
  'Supabase',
  'SQLite',
  'Vercel',
  'Rust',
  'Python',
  'Playwright',
];
