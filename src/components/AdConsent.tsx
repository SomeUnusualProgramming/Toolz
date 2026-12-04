import { useEffect, useState } from 'preact/hooks';
import type { Lang } from '../core/types';

interface Props {
  lang: Lang;
  accept: string;
  decline: string;
  text: string;
  label: string;
  privacyLabel: string;
  privacyPath: string;
}

const CONSENT_KEY = 'toolz_ad_consent';

export default function AdConsent({ lang, accept, decline, text, label, privacyLabel, privacyPath }: Props) {
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    try {
      setChoice(localStorage.getItem(CONSENT_KEY));
    } catch {
      setChoice('declined');
    }
  }, []);

  const choose = (value: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // The request still works in memory for this page.
    }
    setChoice(value);
    window.dispatchEvent(new CustomEvent('toolz:ad-consent'));
  };

  if (choice !== null) return null;

  return (
    <aside class="consent-banner" lang={lang} aria-label={label}>
      <p>{text}</p>
      <div class="consent-actions">
        <a class="consent-link" href={privacyPath}>{privacyLabel}</a>
        <button class="btn btn-quiet" type="button" onClick={() => choose('declined')}>{decline}</button>
        <button class="btn" type="button" onClick={() => choose('accepted')}>{accept}</button>
      </div>
    </aside>
  );
}
