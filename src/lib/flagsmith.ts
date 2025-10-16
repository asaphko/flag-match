import flagsmith from 'flagsmith';

let isInitialized = false;

export const initializeFlagsmith = async (apiKey: string, userId?: string) => {
  if (!apiKey) {
    throw new Error('Flagsmith API key is required');
  }

  try {
    await flagsmith.init({
      environmentID: apiKey,
      cacheFlags: true,
      enableAnalytics: true,
      onChange: () => {
        // Callback when flags are updated
        console.log('Flagsmith flags updated');
      },
    });

    // Identify user if provided
    if (userId) {
      await flagsmith.identify(userId);
    }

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

export const getValue = <T = string>(flagName: string, defaultValue?: T): T => {
  if (!isInitialized) {
    return defaultValue as T;
  }
  const value = flagsmith.getValue(flagName);
  return value !== undefined ? (value as T) : (defaultValue as T);
};

export const getAllFlags = () => {
  if (!isInitialized) {
    return {};
  }
  return flagsmith.getAllFlags();
};

export const setTrait = async (key: string, value: string | number | boolean) => {
  if (!isInitialized) {
    throw new Error('Flagsmith not initialized');
  }
  await flagsmith.setTrait(key, value);
};

export const getTrait = (key: string) => {
  if (!isInitialized) {
    return null;
  }
  return flagsmith.getTrait(key);
};

export const identifyUser = async (userId: string, traits?: Record<string, string | number | boolean>) => {
  if (!isInitialized) {
    throw new Error('Flagsmith not initialized');
  }
  await flagsmith.identify(userId, traits);
};

export const logout = () => {
  if (isInitialized) {
    flagsmith.logout();
  }
};

export const isFlagsmithReady = () => isInitialized;

export { flagsmith };
