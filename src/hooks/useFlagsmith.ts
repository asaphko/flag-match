import { useState, useEffect, useCallback } from 'react';
import { getFlag, getValue, getAllFlags, isFlagsmithReady } from '@/lib/flagsmith';

export const useFlag = (flagName: string): boolean => {
  const [enabled, setEnabled] = useState(() => getFlag(flagName));

  useEffect(() => {
    // Update flag value when Flagsmith is ready
    const updateFlag = () => {
      setEnabled(getFlag(flagName));
    };

    updateFlag();

    // Poll for changes (Flagsmith will trigger onChange in the init config)
    const interval = setInterval(updateFlag, 3000);

    return () => clearInterval(interval);
  }, [flagName]);

  return enabled;
};

export const useFlagValue = <T = string>(
  flagName: string,
  defaultValue?: T
): T => {
  const [value, setValue] = useState<T>(() => getValue(flagName, defaultValue));

  useEffect(() => {
    // Update flag value when Flagsmith is ready
    const updateValue = () => {
      setValue(getValue(flagName, defaultValue));
    };

    updateValue();

    // Poll for changes
    const interval = setInterval(updateValue, 3000);

    return () => clearInterval(interval);
  }, [flagName, defaultValue]);

  return value;
};

export const useFlags = () => {
  const [flags, setFlags] = useState(() => getAllFlags());
  const [isReady, setIsReady] = useState(() => isFlagsmithReady());

  useEffect(() => {
    const updateFlags = () => {
      setFlags(getAllFlags());
      setIsReady(isFlagsmithReady());
    };

    updateFlags();

    // Poll for changes
    const interval = setInterval(updateFlags, 3000);

    return () => clearInterval(interval);
  }, []);

  return {
    flags,
    isReady,
    hasFlag: useCallback((flagName: string) => getFlag(flagName), []),
    getValue: useCallback(
      <T = string>(flagName: string, defaultValue?: T) =>
        getValue(flagName, defaultValue),
      []
    ),
  };
};
