import type { SiteDictionary } from '@/lib/i18n';

export const CASE_STUDIES = [
  { slug: 'radia-store', projectNum: '01' },
  { slug: 'abc-store', projectNum: '02' },
  { slug: 'dzwire-news', projectNum: '03' },
  { slug: 'cryptobrainnews', projectNum: '04' },
] as const;

export type CaseStudySlug = (typeof CASE_STUDIES)[number]['slug'];

export function getCaseStudyBySlug(dict: SiteDictionary, slug: string) {
  const definition = CASE_STUDIES.find((item) => item.slug === slug);
  if (!definition) return undefined;

  const project = dict.work.projects.find((item) => item.num === definition.projectNum);
  return project ? { ...definition, project } : undefined;
}

export function getCaseStudyByProjectNum(projectNum: string) {
  return CASE_STUDIES.find((item) => item.projectNum === projectNum);
}
