import { useEffect, useState } from 'preact/hooks';

interface Props {
  publisherId: string;
  slot: string;
  format?: 'leaderboard' | 'rectangle';
  label: string;
  preview?: boolean;
}

const CONSENT_KEY = 'toolz_ad_consent';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function hasAdConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'accepted';
  } catch {
    return false;
  }
}

export default function AdSlot({ publisherId, slot, format = 'rectangle', label, preview = false }: Props) {
  const [visible, setVisible] = useState(hasAdConsent());

  useEffect(() => {
    const update = () => setVisible(hasAdConsent());
    window.addEventListener('toolz:ad-consent', update);
    update();
    return () => window.removeEventListener('toolz:ad-consent', update);
  }, []);

  useEffect(() => {
    if (preview) return;
    if (!visible) return;

    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-toolz-adsense="${publisherId}"]`,
    );

    const initialise = () => {
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      } catch {
        // Ad blockers and failed loads must not affect the tool.
      }
    };

    if (existing) {
      if (existing.dataset.loaded === 'true') initialise();
      else existing.addEventListener('load', initialise, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
    script.dataset.toolzAdsense = publisherId;
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      initialise();
    });
    document.head.appendChild(script);
  }, [publisherId, slot, visible, preview]);

  if (preview) {
    return (
      <aside class={`ad-slot ad-slot-${format} ad-slot-preview`} aria-label={label}>
        <span>{label}</span>
      </aside>
    );
  }

  if (!visible) return null;

  return (
    <aside class={`ad-slot ad-slot-${format}`} aria-label={label}>
      <ins
        class="adsbygoogle"
        style={{ display: 'block', minHeight: format === 'leaderboard' ? '90px' : '250px' }}
        data-ad-client={publisherId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
