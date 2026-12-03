import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/locales';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(locale: Locale): Promise<Project[]> {
  const projects = await getCollection('projects', (project) => project.id.startsWith(`${locale}/`));
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(locale: Locale): Promise<Project[]> {
  return (await getProjects(locale)).filter((project) => project.data.featured);
}

export async function getProjectPaths(locale: Locale) {
  const projects = await getProjects(locale);
  return projects.map((project, index) => ({
    params: { slug: project.data.slug },
    props: {
      project,
      prev: projects[(index - 1 + projects.length) % projects.length],
      next: projects[(index + 1) % projects.length],
    },
  }));
}

export function padIndex(value: number): string {
  return String(value).padStart(2, '0');
}
