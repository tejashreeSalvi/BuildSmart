// Simple admin authentication utilities
// In a production app, this would use proper JWT tokens and secure backend authentication

export const checkAdminAuth = (): boolean => {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem('adminAuth') === 'authenticated';
};

export const clearAdminAuth = (): void => {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('adminAuth');
};

export const setAdminAuth = (): void => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem('adminAuth', 'authenticated');
};