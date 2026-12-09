const LEGACY_PROGRESS_KEY = "fplus-progress-v1";

export function progressStorageKey(userId: string | null) {
  return userId ? `${LEGACY_PROGRESS_KEY}:${userId}` : `${LEGACY_PROGRESS_KEY}:guest`;
}
