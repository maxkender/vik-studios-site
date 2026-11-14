import en from './en';
import fr from './fr';
import type { Locale } from '../config';

export const content = { en, fr };
export const t = (locale: Locale) => content[locale];
