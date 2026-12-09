export const CONSENT_KEY = 'smartexpedite_cookie_consent';
// Change only when the purposes or terms of consent materially change.
const POLICY_VERSION = 1;
let unsaved = null;

export function readPreference() {
  if (unsaved) return unsaved;
  let raw;
  try { raw = localStorage.getItem(CONSENT_KEY); }
  catch { return null; }
  try {
    const record = JSON.parse(raw);
    if (record?.version === POLICY_VERSION && record.necessary === true &&
        typeof record.adMeasurement === 'boolean' && Number.isSafeInteger(record.timestamp) &&
        record.timestamp > 0 && record.timestamp <= Date.now()) return record;
  } catch { /* An unreadable record needs a fresh choice. */ }
  return null;
}

export function savePreference(adMeasurement) {
  const record = { version: POLICY_VERSION, timestamp: Date.now(), necessary: true, adMeasurement };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    unsaved = null;
  } catch {
    unsaved = record;
    // If writes hit a quota, invalidate any previous grant on disk.
    try { localStorage.removeItem(CONSENT_KEY); } catch { /* Storage is inaccessible. */ }
  }
  return record;
}
