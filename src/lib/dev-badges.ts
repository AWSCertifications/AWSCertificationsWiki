/**
 * Redistribution permission for the 600x600 AI Business Strategist badge is
 * not established. Show it only under the Vite development server; production
 * builds keep the neutral fallback and postbuild removes the copied asset.
 */
export const DEVELOPMENT_ONLY_AIB_BADGE_FILE = 'ai-business-strategist.png';

export const isDevelopmentOnlyBadgeEnabled = (): boolean => {
  try {
    return import.meta.env['DEV'] === true;
  } catch {
    return false;
  }
};
