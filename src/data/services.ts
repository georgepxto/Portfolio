import { projectPath, type Locale } from '../i18n/locales';

export interface Service {
  title: string;
  description: string;
  example: string;
  href: string;
}

export const services: Record<Locale, Service[]> = {
  pt: [
    {
      title: 'Sites para empresas',
      description: 'Landing pages e sites institucionais rápidos, prontos para aparecer no Google.',
      example: 'ex.: Lunna Pijama',
      href: projectPath('pt', 'lunna-pijama'),
    },
    {
      title: 'Sistemas sob medida',
      description: 'Plataformas de gestão com níveis de acesso, relatórios e auditoria.',
      example: 'ex.: gestão de assistência social',
      href: projectPath('pt', 'gestao-assistencia-social'),
    },
    {
      title: 'Ajustes e evolução',
      description: 'Correções, melhorias e novas funções em sistemas e sites que já estão no ar.',
      example: 'ex.: Escalas e folgas',
      href: projectPath('pt', 'escalas-e-folgas'),
    },
  ],
  en: [
    {
      title: 'Websites for businesses',
      description: 'Fast landing pages and company websites, ready to show up on Google.',
      example: 'e.g. Lunna Pijama',
      href: projectPath('en', 'lunna-pijama'),
    },
    {
      title: 'Custom systems',
      description: 'Management platforms with access levels, reports and audit trails.',
      example: 'e.g. social assistance management',
      href: projectPath('en', 'gestao-assistencia-social'),
    },
    {
      title: 'Fixes and new features',
      description: 'Fixes, improvements and new features for systems and websites that are already live.',
      example: 'e.g. Shifts and days off',
      href: projectPath('en', 'escalas-e-folgas'),
    },
  ],
};
