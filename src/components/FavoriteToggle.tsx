import { useEffect, useState } from 'preact/hooks';
import { FAVORITES_STORAGE_KEY, readFavoriteIds, writeFavoriteIds } from '../core/favorites';

interface Props {
  toolId: string;
  addLabel: string;
  removeLabel: string;
}

export default function FavoriteToggle({ toolId, addLabel, removeLabel }: Props) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        setFavorite(readFavoriteIds(window.localStorage).has(toolId));
      } catch {
        setFavorite(false);
      }
    };
    sync();

    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_STORAGE_KEY) sync();
    };
    const onFavoritesChange = () => sync();

    window.addEventListener('storage', onStorage);
    window.addEventListener('toolz:favorites-change', onFavoritesChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('toolz:favorites-change', onFavoritesChange);
    };
  }, [toolId]);

  const toggle = () => {
    try {
      const ids = readFavoriteIds(window.localStorage);
      if (ids.has(toolId)) ids.delete(toolId);
      else ids.add(toolId);
      writeFavoriteIds(ids, window.localStorage);
      setFavorite(ids.has(toolId));
      window.dispatchEvent(new Event('toolz:favorites-change'));
    } catch {
      /* ignore unavailable or corrupted storage */
    }
  };

  return (
    <button
      type="button"
      class={`favorite-toggle${favorite ? ' is-favorite' : ''}`}
      aria-label={favorite ? removeLabel : addLabel}
      aria-pressed={favorite}
      title={favorite ? removeLabel : addLabel}
      onClick={toggle}
    >
      <svg class="favorite-heart" viewBox="0 0 24 24" width="20" height="20" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
