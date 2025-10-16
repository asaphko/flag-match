const STORAGE_KEYS = {
  API_KEY: 'flagsmith_api_key',
  ADMIN_API_KEY: 'flagsmith_admin_api_key',
  SKIPPED_REQUESTS: 'skipped_change_requests',
} as const;

export const storage = {
  getApiKey: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.API_KEY);
  },

  setApiKey: (apiKey: string): void => {
    localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
  },

  getAdminApiKey: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_API_KEY);
  },

  setAdminApiKey: (apiKey: string): void => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_API_KEY, apiKey);
  },

  getSkippedRequests: (): string[] => {
    const skipped = localStorage.getItem(STORAGE_KEYS.SKIPPED_REQUESTS);
    return skipped ? JSON.parse(skipped) : [];
  },

  addSkippedRequest: (requestId: string): void => {
    const skipped = storage.getSkippedRequests();
    if (!skipped.includes(requestId)) {
      skipped.push(requestId);
      localStorage.setItem(STORAGE_KEYS.SKIPPED_REQUESTS, JSON.stringify(skipped));
    }
  },

  clearSkippedRequests: (): void => {
    localStorage.removeItem(STORAGE_KEYS.SKIPPED_REQUESTS);
  },
};
