import type { Locale } from '../i18n/locales';

export type LabBadge = 'repository' | 'site' | 'private' | 'progress';

export interface LabItem {
  name: string;
  description: string;
  stack: string;
  href?: string;
  linkLabel?: 'repository' | 'site';
  status?: 'private' | 'progress';
}

export const labBadges: Record<Locale, Record<LabBadge, string>> = {
  pt: { repository: 'repositório', site: 'site', private: 'privado', progress: 'em andamento' },
  en: { repository: 'repository', site: 'website', private: 'private', progress: 'in progress' },
};

interface LabEntry extends Omit<LabItem, 'name' | 'description'> {
  name: Record<Locale, string> | string;
  description: Record<Locale, string>;
}

const entries: LabEntry[] = [
  {
    name: 'Wireless Battery',
    description: {
      pt: 'Mostra na barra de tarefas do Windows a bateria do mouse, teclado, fone e controle sem fio, sem o software de cada marca.',
      en: "Shows the battery of wireless mice, keyboards, headsets and controllers in the Windows taskbar, without each brand's software.",
    },
    stack: 'Rust · Win32',
    href: 'https://github.com/georgepxto/wireless-battery-rust',
    linkLabel: 'repository',
  },
  {
    name: 'Caça-Cliente',
    description: {
      pt: 'Encontra empresas locais sem site no Google Maps, para prospecção.',
      en: 'Finds local businesses without a website on Google Maps, for prospecting.',
    },
    stack: 'React · Node · Playwright',
    status: 'private',
  },
  {
    name: 'MonitorHub',
    description: {
      pt: 'Acompanha as páginas de status de bancos brasileiros e do PIX em tempo real.',
      en: 'Tracks the status pages of Brazilian banks and PIX in real time.',
    },
    stack: 'Node · React',
    href: 'https://github.com/georgepxto/Monitor',
    linkLabel: 'repository',
  },
  {
    name: 'FilaKaraokê',
    description: {
      pt: 'Fila de karaokê em tempo real: cada convidado entra pelo celular e avisa quando terminou de cantar.',
      en: 'Real-time karaoke queue: each guest joins from their phone and marks when they are done singing.',
    },
    stack: 'React · Supabase',
    status: 'private',
  },
  {
    name: { pt: 'Bots de licitação', en: 'Bidding bots' },
    description: {
      pt: 'Acompanham licitações e diários oficiais do Piauí e avisam no Telegram quando sai algo de interesse.',
      en: "Track public bids and Piauí's official gazettes and send a Telegram alert when something relevant comes out.",
    },
    stack: 'Python · Node · Telegram',
  },
  {
    name: { pt: 'Bot de Figurinhas', en: 'Sticker Bot' },
    description: {
      pt: 'Transforma fotos e vídeos em figurinhas, normais e animadas, direto no WhatsApp.',
      en: 'Turns photos and videos into stickers, static and animated, right inside WhatsApp.',
    },
    stack: 'Node · ffmpeg',
    href: 'https://github.com/georgepxto/botfigurinhawpp',
    linkLabel: 'repository',
  },
  {
    name: 'Início',
    description: {
      pt: 'Launcher leve para Google TV, feito para a TCL C6K.',
      en: 'Lightweight Google TV launcher, made for the TCL C6K.',
    },
    stack: 'Google TV',
    status: 'private',
  },
  {
    name: 'MCHOSE V9',
    description: {
      pt: 'App portátil para controlar o headset MCHOSE V9 Pro sem o software oficial.',
      en: 'Portable app to control the MCHOSE V9 Pro headset without the official software.',
    },
    stack: 'Rust',
    status: 'progress',
  },
  {
    name: 'MercadoSystem',
    description: {
      pt: 'Gestão de feiras de alimentos: vendedores, boxes, horários, check-in, produtos e pedidos.',
      en: 'Management for food markets: vendors, stalls, schedules, check-in, products and orders.',
    },
    stack: 'Laravel · PHP · MySQL',
    href: 'https://github.com/georgepxto/MercadoSytem',
    linkLabel: 'repository',
  },
  {
    name: { pt: 'Gerador de Códigos', en: 'Code Generator' },
    description: {
      pt: 'Gera os códigos internos que eu usava no trabalho e copia com um clique, com histórico.',
      en: 'Generates the internal codes I used at work and copies them in one click, with history.',
    },
    stack: 'HTML · CSS · JavaScript',
    href: 'https://github.com/georgepxto/Gerador-de-Codigos',
    linkLabel: 'repository',
  },
];

export const lab: Record<Locale, LabItem[]> = {
  pt: entries.map((entry) => localize(entry, 'pt')),
  en: entries.map((entry) => localize(entry, 'en')),
};

function localize(entry: LabEntry, locale: Locale): LabItem {
  return {
    ...entry,
    name: typeof entry.name === 'string' ? entry.name : entry.name[locale],
    description: entry.description[locale],
  };
}
