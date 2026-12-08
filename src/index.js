'use strict';

export function buildBaseSettings() {
  // TODO: return the full base settings object
  return {};
}

export function updateEmailNotifications(settings, enabled) {
  // TODO: return a new settings object
  return settings;
}

export function buildSettingsState(enabled) {
  const original = buildBaseSettings();
  const updated = updateEmailNotifications(original, enabled);

  return {
    originalEmail: original.notifications?.email ?? null,
    updatedEmail: updated.notifications?.email ?? null,
    smsStillEnabled: null, // TODO: sms flag from the updated settings
    themeStill: '', // TODO: theme from the updated settings
    sameReference: original === updated,
  };
}
