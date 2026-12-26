/** The address of every file that a language needs without internet, with a fingerprint of what is in it. */
export type OfflineFiles = Record<string, string>;

/** What a phone has to download and delete, so that its copy is the same as the site. */
export function listChanges(saved: OfflineFiles, current: OfflineFiles): { outdated: string[]; removed: string[] } {
  return {
    outdated: Object.keys(current).filter((url) => saved[url] !== current[url]),
    removed: Object.keys(saved).filter((url) => !(url in current)),
  };
}
