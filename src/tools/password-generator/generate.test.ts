import { describe, expect, it } from 'vitest';
import { generatePassword, passwordPoolSize } from './generate';

describe('password generator', () => {
  it('generates the requested length and includes each selected character type', () => {
    const password = generatePassword({
      length: 24,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeAmbiguous: true,
      allowedCharacters: '',
      requiredCharacters: '',
      forbiddenCharacters: '',
    });

    expect(password).toHaveLength(24);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
  });

  it('rejects a password with no character type', () => {
    expect(() => generatePassword({
      length: 16,
      uppercase: false,
      lowercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
      allowedCharacters: '',
      requiredCharacters: '',
      forbiddenCharacters: '',
    })).toThrow();
  });

  it('can exclude ambiguous characters', () => {
    const password = generatePassword({
      length: 64,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: false,
      excludeAmbiguous: true,
      allowedCharacters: '',
      requiredCharacters: '',
      forbiddenCharacters: '',
    });
    expect(password).not.toMatch(/[Il1O0]/);
  });

  it('calculates a larger pool when more character types are enabled', () => {
    const base = passwordPoolSize({
      length: 16, uppercase: true, lowercase: true, numbers: false, symbols: false, excludeAmbiguous: false,
      allowedCharacters: '', requiredCharacters: '', forbiddenCharacters: '',
    });
    const all = passwordPoolSize({
      length: 16, uppercase: true, lowercase: true, numbers: true, symbols: true, excludeAmbiguous: false,
      allowedCharacters: '', requiredCharacters: '', forbiddenCharacters: '',
    });
    expect(all).toBeGreaterThan(base);
  });

  it('honors required and forbidden characters', () => {
    const password = generatePassword({
      length: 24,
      uppercase: true,
      lowercase: true,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
      allowedCharacters: '',
      requiredCharacters: 'XYZ',
      forbiddenCharacters: '0123456789',
    });

    expect(password).toContain('X');
    expect(password).toContain('Y');
    expect(password).toContain('Z');
    expect(password).not.toMatch(/[0-9]/);
  });

  it('uses custom allowed characters and rejects incompatible required characters', () => {
    const options = {
      length: 12,
      uppercase: false,
      lowercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
      allowedCharacters: 'abc',
      requiredCharacters: 'a',
      forbiddenCharacters: 'c',
    };

    expect(generatePassword(options)).toMatch(/^[ab]{12}$/);
    expect(() => generatePassword({ ...options, requiredCharacters: 'z' })).toThrow();
  });
});
