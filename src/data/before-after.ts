import type { Locale } from '../i18n/locales';

export interface BeforeAfter {
  project: string;
  kind: string;
  before: string;
  after: string;
  stack: string[];
  slug: string;
}

export const beforeAfter: Record<Locale, BeforeAfter[]> = {
  pt: [
    {
      project: 'Óticas Popular',
      kind: 'Loja online',
      before: 'Um site-folheto: pop-up na cara, nenhum preço e toda dúvida virando mensagem no WhatsApp.',
      after: 'Catálogo com preço e parcelas, estoque por loja, carrinho e retirada numa das duas lojas.',
      stack: ['Next.js', 'Tailwind', 'Node.js', 'Asaas'],
      slug: 'oticas-popular',
    },
    {
      project: 'Veras Clin',
      kind: 'Site de consultório',
      before: 'O consultório só existia no Instagram, e marcar uma consulta começava com uma pergunta no direct.',
      after: 'Um site encontrado no Google, com quiz de avaliação e agendamento pelo WhatsApp com a mensagem pronta.',
      stack: ['React 19', 'Vite', 'CSS', 'Vercel', 'SEO local'],
      slug: 'veras-clin',
    },
    {
      project: 'Escalas e folgas',
      kind: 'App interno de RH',
      before: 'A escala do mês saía numa planilha enviada pelo WhatsApp.',
      after: 'Cada colaborador prevê o seu mês, vê as férias e pede folga ou troca de horário pelo app.',
      stack: ['React 19', 'TypeScript', 'Hono', 'MariaDB', 'PWA'],
      slug: 'escalas-e-folgas',
    },
    {
      project: 'TakeOne',
      kind: 'CRM para audiovisual',
      before: 'Clientes, pacotes, agenda e pagamentos espalhados em planilhas e no WhatsApp.',
      after: 'Clientes, pacotes, valores, gravações, entregas e pagamentos num lugar só.',
      stack: ['React 19', 'Vite', 'Supabase', 'Google Calendar'],
      slug: 'takeone',
    },
    {
      project: 'Lunna Pijama',
      kind: 'Site da marca',
      before: 'A marca só existia no Instagram.',
      after: 'Um site com a identidade da loja que leva a cliente das fotos dos pijamas direto para a conversa no WhatsApp.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'SEO local'],
      slug: 'lunna-pijama',
    },
  ],
  en: [
    {
      project: 'Óticas Popular',
      kind: 'Online store',
      before: 'A brochure website: a pop-up in your face, no prices, and every question turning into a WhatsApp message.',
      after: 'A catalog with prices and installments, stock per store, a cart and pickup at either store.',
      stack: ['Next.js', 'Tailwind', 'Node.js', 'Asaas'],
      slug: 'oticas-popular',
    },
    {
      project: 'Veras Clin',
      kind: 'Dental practice website',
      before: 'The practice only existed on Instagram, and booking started with a question in a DM.',
      after: 'A website found on Google, with an evaluation quiz and WhatsApp booking with the message ready.',
      stack: ['React 19', 'Vite', 'CSS', 'Vercel', 'Local SEO'],
      slug: 'veras-clin',
    },
    {
      project: 'Shifts and days off',
      kind: 'Internal HR app',
      before: "The month's schedule came out as a spreadsheet sent over WhatsApp.",
      after: 'Each employee can plan their month, see vacations and request a day off or a shift swap in the app.',
      stack: ['React 19', 'TypeScript', 'Hono', 'MariaDB', 'PWA'],
      slug: 'escalas-e-folgas',
    },
    {
      project: 'TakeOne',
      kind: 'CRM for video production',
      before: 'Clients, packages, schedule and payments scattered across spreadsheets and WhatsApp.',
      after: 'Clients, packages, prices, shoots, deliveries and payments all in one place.',
      stack: ['React 19', 'Vite', 'Supabase', 'Google Calendar'],
      slug: 'takeone',
    },
    {
      project: 'Lunna Pijama',
      kind: 'Brand website',
      before: 'The brand only existed on Instagram.',
      after: "A website with the store's identity that takes customers from the pajama photos straight to a WhatsApp chat.",
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'Local SEO'],
      slug: 'lunna-pijama',
    },
  ],
};
