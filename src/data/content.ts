/**
 * Localized résumé content. `profile.ts` is the pt-BR source; `profile.en.ts`
 * and `profile.es.ts` mirror it. Contact details (e-mail, socials, résumé file)
 * are shared and always come from `profile.ts`.
 */
import type { Lang } from "../i18n";
import * as pt from "./profile";
import type { CaseStudy, Discipline, Link, Metric, Role } from "./profile";
import { content as en } from "./profile.en";
import { content as es } from "./profile.es";

export type Identity = { -readonly [K in keyof typeof pt.identity]: string };
export type SideProject = Link & { description: string; stack: string };

export type Content = {
  identity: Identity;
  metrics: Metric[];
  cases: CaseStudy[];
  sideProjects: SideProject[];
  disciplines: Discipline[];
  experience: Role[];
  education: { degree: string; school: string; period: string };
  navigation: Link[];
};

const content: Record<Lang, Content> = {
  pt: {
    identity: pt.identity,
    metrics: pt.metrics,
    cases: pt.cases,
    sideProjects: pt.sideProjects,
    disciplines: pt.disciplines,
    experience: pt.experience,
    education: pt.education,
    navigation: pt.navigation,
  },
  en,
  es,
};

export function getContent(lang: Lang): Content {
  return content[lang];
}

export { socials, resumeFile } from "./profile";
