import flagsmith from 'flagsmith';

let isInitialized = false;

export const initializeFlagsmith = async (apiKey: string) => {
  if (!apiKey) {
    throw new Error('Flagsmith API key is required');
  }

  try {
    await flagsmith.init({
      environmentID: apiKey,
      cacheFlags: true,
      enableAnalytics: true,
    });
    isInitialized = true;
    return true;
  } catch (error) {
    console.error('Failed to initialize Flagsmith:', error);
    throw error;
  }
};

export const getFlag = (flagName: string): boolean => {
  if (!isInitialized) {
    return false;
  }
  return flagsmith.hasFeature(flagName);
};

export const isFlagsmithReady = () => isInitialized;
