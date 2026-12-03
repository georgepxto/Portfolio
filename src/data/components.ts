import type { Locale } from '../i18n/locales';

export type ComponentCategory = 'tema' | 'dados' | 'navegacao' | 'movimento';

export type ComponentStatus = 'publicado' | 'em-breve';

export type ComponentPreview = 'pull-cord' | 'github-activity' | 'glass-nav' | 'scroll-ring' | 'step-timeline' | 'dot-field' | 'copy-button';

export interface ShowcaseComponent {
  tag: string;
  folder: string;
  category: ComponentCategory;
  status: ComponentStatus;
  description: Record<Locale, string>;
  preview?: ComponentPreview;
  home?: boolean;
}

export const componentsRepoUrl = 'https://github.com/georgepxto/web-components';

export const componentCategories: Record<Locale, { value: ComponentCategory; label: string }[]> = {
  pt: [
    { value: 'tema', label: 'Tema' },
    { value: 'dados', label: 'Dados' },
    { value: 'navegacao', label: 'Navegação' },
    { value: 'movimento', label: 'Movimento' },
  ],
  en: [
    { value: 'tema', label: 'Theme' },
    { value: 'dados', label: 'Data' },
    { value: 'navegacao', label: 'Navigation' },
    { value: 'movimento', label: 'Motion' },
  ],
};

export const components: ShowcaseComponent[] = [
  {
    tag: 'pull-cord',
    folder: 'pull-cord',
    category: 'tema',
    status: 'publicado',
    description: {
      pt: 'Cordinha que alterna o tema claro e escuro, com física de mola e revelação circular.',
      en: 'A pull cord that toggles light and dark themes, with spring physics and a circular reveal.',
    },
    preview: 'pull-cord',
    home: true,
  },
  {
    tag: 'github-activity',
    folder: 'github-activity',
    category: 'dados',
    status: 'publicado',
    description: {
      pt: 'Calendário de contribuições do GitHub com estatísticas, temas, i18n e coleta no build.',
      en: 'GitHub contribution calendar with stats, themes, i18n and build-time fetching.',
    },
    preview: 'github-activity',
    home: true,
  },
  {
    tag: 'glass-nav',
    folder: 'glass-nav',
    category: 'navegacao',
    status: 'publicado',
    description: {
      pt: 'Barra de navegação flutuante de vidro, com desfoque e link ativo por seção.',
      en: 'Floating glass navigation bar, with blur and an active link per section.',
    },
    preview: 'glass-nav',
  },
  {
    tag: 'scroll-ring',
    folder: 'scroll-ring',
    category: 'navegacao',
    status: 'publicado',
    description: {
      pt: 'Botão de voltar ao topo com anel que mostra o progresso da leitura.',
      en: 'Back-to-top button with a ring that shows reading progress.',
    },
    preview: 'scroll-ring',
  },
  {
    tag: 'step-timeline',
    folder: 'step-timeline',
    category: 'movimento',
    status: 'publicado',
    description: {
      pt: 'Linha do tempo de etapas que se preenche quando a seção entra na tela.',
      en: 'Step timeline that fills in as the section scrolls into view.',
    },
    preview: 'step-timeline',
  },
  {
    tag: 'dot-field',
    folder: 'dot-field',
    category: 'movimento',
    status: 'publicado',
    description: {
      pt: 'Fundo de pontos que reage ao cursor. Leve, em canvas, sem WebGL.',
      en: 'Dot background that reacts to the cursor. Lightweight, canvas-based, no WebGL.',
    },
    preview: 'dot-field',
    home: true,
  },
  {
    tag: 'copy-button',
    folder: 'copy-button',
    category: 'movimento',
    status: 'publicado',
    description: {
      pt: 'Botão de copiar em que o ícone vira um check desenhado e o texto rola para confirmar.',
      en: 'Copy button whose icon turns into a drawn check while the label rolls to confirm.',
    },
    preview: 'copy-button',
  },
];

export const categoryLabel = (value: ComponentCategory, locale: Locale) =>
  componentCategories[locale].find((category) => category.value === value)?.label ?? value;

export const componentUrl = (component: ShowcaseComponent) => `${componentsRepoUrl}/tree/main/${component.folder}`;
