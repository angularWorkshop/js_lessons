import { describe, expect, it } from 'vitest';
import {
  buildSettingsSummary,
  mergeWorkshopSettings,
} from '../../src/index.js';

const defaultSettings = {
  theme: 'light',
  language: 'ru',
  pageSize: 10,
};

const userSettings = {
  language: 'en',
};

describe('merge default settings', () => {
  it('keeps defaults and applies user overrides', () => {
    expect(mergeWorkshopSettings(defaultSettings, userSettings)).toEqual({
      theme: 'light',
      language: 'en',
      pageSize: 10,
    });
  });

  it('builds a readable summary from the merged settings', () => {
    expect(buildSettingsSummary(defaultSettings, userSettings)).toBe(
      'Theme: light, language: en, page size: 10',
    );
  });

  it('does not lose defaults when user settings are empty', () => {
    expect(mergeWorkshopSettings(defaultSettings, {})).toEqual(defaultSettings);
  });

  it('returns a new object and leaves both inputs unchanged', () => {
    const defaults = { theme: 'light', language: 'ru', pageSize: 10 };
    const user = { theme: 'dark' };
    const merged = mergeWorkshopSettings(defaults, user);

    expect(merged).toEqual({ theme: 'dark', language: 'ru', pageSize: 10 });
    expect(merged === defaults).toBe(false);
    expect(defaults).toEqual({ theme: 'light', language: 'ru', pageSize: 10 });
    expect(user).toEqual({ theme: 'dark' });
  });

  it('uses every user override in the summary', () => {
    expect(buildSettingsSummary(defaultSettings, { theme: 'dark', pageSize: 25 })).toBe(
      'Theme: dark, language: ru, page size: 25',
    );
  });
});
