import type { Lang } from '../core/types';
import type { UIStrings } from './locales/en';
import { en } from './locales/en';
import pl from './locales/pl';

export const SITE_NAME = 'Toolz';
export const strings: Record<Lang, UIStrings> = { en, pl };
