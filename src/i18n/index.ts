import type { Lang } from '../core/types';
import type { UIStrings } from './locales/en';
import { en } from './locales/en';
import pl from './locales/pl';
import es from './locales/es';
import fr from './locales/fr';

export const SITE_NAME = 'Toolz';
export const strings: Record<Lang, UIStrings> = { en, pl, es, fr };
