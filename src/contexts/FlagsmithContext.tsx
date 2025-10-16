import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initializeFlagsmith, isFlagsmithReady, getAllFlags } from '@/lib/flagsmith';
import { storage } from '@/lib/storage';

interface FlagsmithContextType {
  isReady: boolean;
  isLoading: boolean;
  flags: Record<string, any>;
  error: string | null;
  refreshFlags: () => Promise<void>;
}

const FlagsmithContext = createContext<FlagsmithContextType | undefined>(undefined);

interface FlagsmithProviderProps {
  children: ReactNode;
}

export const FlagsmithProvider: React.FC<FlagsmithProviderProps> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [flags, setFlags] = useState<Record<string, any>>({});
  const [error, setError] = useState<string | null>(null);

  const initFlags = async () => {
    const apiKey = storage.getApiKey();

    if (!apiKey) {
      setIsReady(false);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await initializeFlagsmith(apiKey);
      setFlags(getAllFlags());
      setIsReady(true);
    } catch (err) {
      console.error('Failed to initialize Flagsmith:', err);
      setError('Failed to load feature flags');
      setIsReady(false);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshFlags = async () => {
    if (isFlagsmithReady()) {
      setFlags(getAllFlags());
    } else {
      await initFlags();
    }
  };

  useEffect(() => {
    initFlags();
  }, []);

  return (
    <FlagsmithContext.Provider
      value={{
        isReady,
        isLoading,
        flags,
        error,
        refreshFlags,
      }}
    >
      {children}
    </FlagsmithContext.Provider>
  );
};

export const useFlagsmithContext = () => {
  const context = useContext(FlagsmithContext);
  if (context === undefined) {
    throw new Error('useFlagsmithContext must be used within a FlagsmithProvider');
  }
  return context;
};
