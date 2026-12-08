import { describe, expect, it } from 'vitest';
import {
  buildAddress,
  buildProfileState,
  buildUserProfile,
} from '../../src/index.js';

describe('build user profile object', () => {
  it('builds a nested address object', () => {
    expect(buildAddress('Moscow', 'Russia')).toEqual({
      city: 'Moscow',
      country: 'Russia',
    });
  });

  it('builds one profile object from separate values', () => {
    expect(buildUserProfile('Anna', 'Lee', 'Moscow', 'Russia')).toEqual({
      firstName: 'Anna',
      lastName: 'Lee',
      fullName: 'Anna Lee',
      address: {
        city: 'Moscow',
        country: 'Russia',
      },
      isActive: true,
    });
  });

  it('builds a predictable state with profile and summary', () => {
    expect(buildProfileState('Anna', 'Lee', 'Moscow', 'Russia')).toEqual({
      profile: {
        firstName: 'Anna',
        lastName: 'Lee',
        fullName: 'Anna Lee',
        address: {
          city: 'Moscow',
          country: 'Russia',
        },
        isActive: true,
      },
      summary: 'Anna Lee - Moscow, Russia',
    });
  });

  it('builds the summary from the values of each call', () => {
    expect(buildProfileState('Max', 'Kim', 'Oslo', 'Norway').summary).toBe('Max Kim - Oslo, Norway');
  });

  it('creates a separate address object on every call', () => {
    const first = buildUserProfile('Anna', 'Lee', 'Oslo', 'Norway');
    const second = buildUserProfile('Max', 'Kim', 'Oslo', 'Norway');

    expect(first.address.city).toBe('Oslo');
    expect(first.address === second.address).toBe(false);
    expect(first.address).toEqual(second.address);
  });
});
