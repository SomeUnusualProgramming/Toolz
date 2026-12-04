import type { Lang } from '../../core/types';

type MessageShape<T> = T extends string
  ? string
  : T extends object
    ? { [K in keyof T]: MessageShape<T[K]> }
    : T;

export function defineMessages<T extends Record<Lang, object>>(
  messages: T & { [L in Lang]: MessageShape<T['en']> },
): T {
  return messages;
}
