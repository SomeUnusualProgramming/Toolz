import { useEffect, useState } from 'preact/hooks';
import type { Lang } from '../../core/types';
import { generatePassword, passwordPoolSize, type PasswordOptions } from './generate';
import { WorkflowStage, WorkflowStages } from '../../components/WorkflowStages';
import { downloadText } from '../../core/download';

const T = {
  en: {
    length: 'Length', count: 'Number of passwords', uppercase: 'Uppercase', lowercase: 'Lowercase', numbers: 'Numbers',
    symbols: 'Punctuation and symbols', ambiguous: 'Exclude ambiguous characters', generate: 'Generate passwords',
    copy: 'Copy all', copied: 'Copied', strength: 'Estimated strength', bits: 'bits',
    allowed: 'Allowed characters (optional; replaces character types)',
    required: 'Characters that must appear', forbidden: 'Characters that must not appear',
    copyOne: 'Copy', error: 'Choose a character type or enter allowed characters.',
    genericError: 'The character rules conflict. Check the allowed, required and forbidden characters.',
  },
  pl: {
    length: 'Długość', count: 'Liczba haseł', uppercase: 'Wielkie litery', lowercase: 'Małe litery', numbers: 'Cyfry',
    symbols: 'Znaki interpunkcyjne i specjalne', ambiguous: 'Wyklucz podobne znaki', generate: 'Generuj hasła',
    copy: 'Kopiuj wszystkie', copied: 'Skopiowano', strength: 'Szacowana siła', bits: 'bitów',
    allowed: 'Dozwolone znaki (opcjonalnie; zastępują wybrane rodzaje)',
    required: 'Znaki, które muszą wystąpić', forbidden: 'Znaki, które nie mogą wystąpić',
    copyOne: 'Kopiuj', error: 'Wybierz rodzaj znaków albo wpisz dozwolone znaki.',
    genericError: 'Reguły znaków są sprzeczne. Sprawdź dozwolone, wymagane i wykluczone znaki.',
  },
  es: {
    length: 'Longitud', count: 'Número de contraseñas', uppercase: 'Mayúsculas', lowercase: 'Minúsculas', numbers: 'Números',
    symbols: 'Puntuación y símbolos', ambiguous: 'Excluir caracteres ambiguos', generate: 'Generar contraseñas',
    copy: 'Copiar todas', copied: 'Copiado', strength: 'Seguridad estimada', bits: 'bits',
    allowed: 'Caracteres permitidos (opcional; sustituyen los tipos de caracteres)',
    required: 'Caracteres obligatorios', forbidden: 'Caracteres prohibidos',
    copyOne: 'Copiar', error: 'Elige un tipo de carácter o introduce caracteres permitidos.',
    genericError: 'Las reglas de caracteres son incompatibles. Revisa los caracteres permitidos, obligatorios y prohibidos.',
  },
  fr: {
    length: 'Longueur', count: 'Nombre de mots de passe', uppercase: 'Majuscules', lowercase: 'Minuscules', numbers: 'Chiffres',
    symbols: 'Ponctuation et symboles', ambiguous: 'Exclure les caractères ambigus', generate: 'Générer des mots de passe',
    copy: 'Tout copier', copied: 'Copié', strength: 'Robustesse estimée', bits: 'bits',
    allowed: 'Caractères autorisés (facultatif ; remplace les types de caractères)',
    required: 'Caractères obligatoires', forbidden: 'Caractères interdits',
    copyOne: 'Copier', error: 'Choisissez un type de caractère ou saisissez des caractères autorisés.',
    genericError: 'Les règles de caractères sont incompatibles. Vérifiez les caractères autorisés, obligatoires et interdits.',
  },
} as const;

export default function PasswordGenerator({ lang, strings }: { lang: Lang; strings: Record<string, string> }) {
  const t = T[lang];
  const [options, setOptions] = useState<PasswordOptions>({
    length: 20, uppercase: true, lowercase: true, numbers: true, symbols: true, excludeAmbiguous: true,
    allowedCharacters: '', requiredCharacters: '', forbiddenCharacters: '',
  });
  const [count, setCount] = useState(1);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    try {
      setPasswords(Array.from({ length: count }, () => generatePassword(options)));
      setError('');
      setCopied(false);
    } catch (e) {
      setPasswords([]);
      setError(e instanceof Error && e.message === 'no-character-types' ? t.error : t.genericError);
    }
  };

  useEffect(generate, []);

  const setOption = (key: keyof PasswordOptions, value: boolean | number) =>
    setOptions((current) => ({ ...current, [key]: value }));

  const copy = async (value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError(strings.err_unknown);
    }
  };

  const poolSize = passwordPoolSize(options);
  const entropy = poolSize > 0 ? Math.round(options.length * Math.log2(poolSize)) : 0;
  const setTextOption = (key: 'allowedCharacters' | 'requiredCharacters' | 'forbiddenCharacters', value: string) =>
    setOptions((current) => ({ ...current, [key]: value }));

  return (
    <WorkflowStages count={2}>
      <WorkflowStage step={1} title={strings.workflowConfiguration}>
        <div class="opts">
          <div class="field">
            <label for="password-length">{t.length}: <output>{options.length}</output></label>
            <input id="password-length" type="range" min="4" max="128" step="1" value={options.length}
              onInput={(e) => setOption('length', Number((e.currentTarget as HTMLInputElement).value))} />
          </div>
          <div class="field">
            <label for="password-count">{t.count}: <output>{count}</output></label>
            <input id="password-count" type="range" min="1" max="50" step="1" value={count}
              onInput={(e) => setCount(Math.max(1, Math.min(50, Number((e.currentTarget as HTMLInputElement).value) || 1)))} />
          </div>
        </div>
        <div class="password-options-grid">
          <fieldset class="password-options password-character-options">
            <label><input type="checkbox" checked={options.uppercase} onChange={(e) => setOption('uppercase', (e.currentTarget as HTMLInputElement).checked)} /> <span>{t.uppercase} <code class="password-symbols">A-Z</code></span></label>
            <label><input type="checkbox" checked={options.lowercase} onChange={(e) => setOption('lowercase', (e.currentTarget as HTMLInputElement).checked)} /> <span>{t.lowercase} <code class="password-symbols">a-z</code></span></label>
            <label><input type="checkbox" checked={options.numbers} onChange={(e) => setOption('numbers', (e.currentTarget as HTMLInputElement).checked)} /> <span>{t.numbers} <code class="password-symbols">0-9</code></span></label>
            <label><input type="checkbox" checked={options.symbols} onChange={(e) => setOption('symbols', (e.currentTarget as HTMLInputElement).checked)} /> <span>{t.symbols} <code class="password-symbols">{'!@#$%^&*()-_=+[]{};:,.?'}</code></span></label>
            <label><input type="checkbox" checked={options.excludeAmbiguous} onChange={(e) => setOption('excludeAmbiguous', (e.currentTarget as HTMLInputElement).checked)} /> {t.ambiguous}</label>
          </fieldset>
          <div class="password-custom-options">
            <div class="field">
              <label for="password-allowed">{t.allowed}</label>
              <input id="password-allowed" type="text" value={options.allowedCharacters}
                onInput={(e) => setTextOption('allowedCharacters', (e.currentTarget as HTMLInputElement).value)} />
            </div>
            <div class="field">
              <label for="password-required">{t.required}</label>
              <input id="password-required" type="text" value={options.requiredCharacters}
                onInput={(e) => setTextOption('requiredCharacters', (e.currentTarget as HTMLInputElement).value)} />
            </div>
            <div class="field">
              <label for="password-forbidden">{t.forbidden}</label>
              <input id="password-forbidden" type="text" value={options.forbiddenCharacters}
                onInput={(e) => setTextOption('forbiddenCharacters', (e.currentTarget as HTMLInputElement).value)} />
            </div>
          </div>
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        <div class="actions password-generate-actions">
          <button class="btn" type="button" onClick={generate}>{t.generate}</button>
        </div>
      </WorkflowStage>
      <WorkflowStage step={2} title={strings.workflowOutput}>
        {passwords.length > 0 && (
          <>
            <ul class="files">
              {passwords.map((password, index) => (
                <li key={`${index}-${password}`}>
                  <code class="password-result">{password}</code>
                  <button class="btn btn-quiet" type="button" onClick={() => copy(password)}>{t.copyOne}</button>
                </li>
              ))}
            </ul>
            <p class="password-strength" aria-live="polite"><strong>{t.strength}:</strong> {entropy} {t.bits}</p>
          </>
        )}
        <div class="actions">
          <button class="btn btn-mark" type="button" disabled={!passwords.length} onClick={() => copy(passwords.join('\n'))}>{copied ? t.copied : t.copy}</button>
          <button class="btn btn-quiet" type="button" disabled={!passwords.length} onClick={() => downloadText(passwords.join('\n'), 'passwords.txt')}>{strings.download}</button>
        </div>
      </WorkflowStage>
    </WorkflowStages>
  );
}
