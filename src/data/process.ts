import type { Locale } from '../i18n/locales';

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Guarantee {
  label: string;
  value: string;
}

export const processSteps: Record<Locale, ProcessStep[]> = {
  pt: [
    {
      title: 'Conversa',
      description: 'Você conta pelo WhatsApp o que precisa resolver. Se for preciso, marcamos uma chamada rápida.',
    },
    {
      title: 'Proposta',
      description: 'Envio por escrito o que será feito, o prazo e o valor antes de começar.',
    },
    {
      title: 'Desenvolvimento',
      description: 'Você acompanha versões que já dá para testar e ajusta no caminho.',
    },
    {
      title: 'Entrega',
      description: 'Coloco no ar, mostro como usar e continuo disponível para ajustes e novas funções.',
    },
  ],
  en: [
    {
      title: 'Conversation',
      description: 'You tell me on WhatsApp what you need to solve. If needed, we set up a quick call.',
    },
    {
      title: 'Proposal',
      description: 'I send you in writing what will be done, the timeline and the price before starting.',
    },
    {
      title: 'Development',
      description: 'You follow along with versions you can already test and adjust things on the way.',
    },
    {
      title: 'Delivery',
      description: 'I put it live, show you how to use it and stay available for tweaks and new features.',
    },
  ],
};

export const guarantees: Record<Locale, Guarantee[]> = {
  pt: [
    { label: 'Orçamento', value: 'sem custo e sem compromisso' },
    { label: 'Resposta', value: 'em até 1 dia útil' },
    { label: 'Valor', value: 'fechado antes de começar' },
  ],
  en: [
    { label: 'Quote', value: 'free, with no commitment' },
    { label: 'Reply', value: 'within 1 business day' },
    { label: 'Price', value: 'agreed before we start' },
  ],
};
