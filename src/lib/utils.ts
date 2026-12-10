import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type {
  CardLanguage,
  CardRegion,
  Discipline,
  EtymologyOrigin,
  IntertextRelation,
} from './schemas';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const DISCIPLINE_META: Record<
  Discipline,
  { label: string; colorClass: string; dotHex: string }
> = {
  filosofia: {
    label: 'Filosofía',
    colorClass: 'text-accent-indigo border-accent-indigo/30 bg-accent-indigo/10',
    dotHex: '#3F4F6B',
  },
  poesia: {
    label: 'Poesía',
    colorClass:
      'text-accent-terracotta border-accent-terracotta/30 bg-accent-terracotta/10',
    dotHex: '#A34828',
  },
  literatura: {
    label: 'Literatura',
    colorClass: 'text-accent-gold border-accent-gold/30 bg-accent-gold/10',
    dotHex: '#9B7432',
  },
  arte: {
    label: 'Arte visual',
    colorClass: 'text-accent-sage border-accent-sage/30 bg-accent-sage/10',
    dotHex: '#4A614D',
  },
};

export const REGION_LABELS: Record<CardRegion, string> = {
  ecuador: 'Ecuador',
  latinoamerica: 'Latinoamérica',
  espana: 'España',
  alemania: 'Alemania / Austria',
  anglosajon: 'Mundo anglosajón',
  universal: 'Clásico universal',
};

export const LANGUAGE_LABELS: Record<CardLanguage, string> = {
  es: 'Español',
  de: 'Alemán · ES',
  en: 'Inglés · ES',
  clasico: 'Traducción al ES',
};

export const RELATION_LABELS: Record<IntertextRelation, string> = {
  influye_en: 'Influye en',
  dialoga_con: 'Dialoga con',
  responde_a: 'Responde a',
  contrasta_con: 'Contrasta con',
};

export const ORIGIN_LABELS: Record<EtymologyOrigin, string> = {
  griego: 'Griego antiguo',
  latin: 'Latín',
  arabe: 'Árabe',
  quechua: 'Quechua / Kichwa',
  aleman: 'Alemán',
  ingles: 'Inglés',
};
