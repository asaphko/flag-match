# Flagsmith SDK Integration Guide

This project is fully integrated with the Flagsmith SDK to enable feature flag control throughout the application.

## 🚀 Quick Start

The Flagsmith SDK is already configured and ready to use. Simply add your Flagsmith API key in the settings dialog to start using feature flags.

## 📦 What's Included

### 1. Core Utilities (`src/lib/flagsmith.ts`)

Enhanced utility functions for interacting with Flagsmith:

- `initializeFlagsmith(apiKey, userId?)` - Initialize the SDK
- `getFlag(flagName)` - Check if a boolean flag is enabled
- `getValue(flagName, defaultValue)` - Get a feature flag value with type safety
- `getAllFlags()` - Get all flags
- `setTrait(key, value)` - Set user traits
- `getTrait(key)` - Get user traits
- `identifyUser(userId, traits?)` - Identify a user with optional traits
- `logout()` - Clear user identification
- `isFlagsmithReady()` - Check if SDK is initialized

### 2. React Hooks (`src/hooks/useFlagsmith.ts`)

Three powerful hooks for React components:

#### `useFlag(flagName: string): boolean`
Use for boolean feature flags with automatic updates.

```tsx
import { useFlag } from '@/hooks/useFlagsmith';

const MyComponent = () => {
  const isEnabled = useFlag('my_feature');

  return isEnabled ? <NewFeature /> : <OldFeature />;
};
```

#### `useFlagValue<T>(flagName: string, defaultValue?: T): T`
Use for configuration values with type safety.

```tsx
import { useFlagValue } from '@/hooks/useFlagsmith';

const MyComponent = () => {
  const maxItems = useFlagValue<number>('max_items', 10);
  const theme = useFlagValue<string>('theme', 'light');

  return <ItemList maxItems={maxItems} theme={theme} />;
};
```

#### `useFlags()`
Use for accessing multiple flags and utility methods.

```tsx
import { useFlags } from '@/hooks/useFlagsmith';

const MyComponent = () => {
  const { flags, isReady, hasFlag, getValue } = useFlags();

  if (!isReady) return <Loading />;

  return (
    <div>
      <p>Total flags: {Object.keys(flags).length}</p>
      {hasFlag('premium') && <PremiumBadge />}
    </div>
  );
};
```

### 3. Context Provider (`src/contexts/FlagsmithContext.tsx`)

A React context that manages Flagsmith state globally:

```tsx
import { useFlagsmithContext } from '@/contexts/FlagsmithContext';

const MyComponent = () => {
  const { isReady, isLoading, flags, error, refreshFlags } = useFlagsmithContext();

  if (isLoading) return <Spinner />;
  if (error) return <Error message={error} />;

  return <div>Flags loaded: {Object.keys(flags).length}</div>;
};
```

## 💡 Usage Examples

### Example 1: Simple Boolean Flag

```tsx
import { useFlag } from '@/hooks/useFlagsmith';

const FeatureToggle = () => {
  const showBetaFeature = useFlag('beta_feature');

  return (
    <div>
      {showBetaFeature && (
        <div className="bg-blue-100 p-4">
          <h3>Beta Feature</h3>
          <p>This is a new experimental feature!</p>
        </div>
      )}
    </div>
  );
};
```

### Example 2: Configuration Values

```tsx
import { useFlagValue } from '@/hooks/useFlagsmith';

const UserDashboard = () => {
  const itemsPerPage = useFlagValue<number>('items_per_page', 20);
  const showAds = useFlagValue<boolean>('show_ads', true);
  const ctaText = useFlagValue<string>('cta_text', 'Get Started');

  return (
    <div>
      <Pagination itemsPerPage={itemsPerPage} />
      {showAds && <AdBanner />}
      <Button>{ctaText}</Button>
    </div>
  );
};
```

### Example 3: Multiple Flags

```tsx
import { useFlags } from '@/hooks/useFlagsmith';

const FeaturePanel = () => {
  const { flags, hasFlag, getValue } = useFlags();

  return (
    <div>
      <h2>Active Features</h2>
      <ul>
        {hasFlag('dark_mode') && <li>Dark Mode ✓</li>}
        {hasFlag('notifications') && <li>Notifications ✓</li>}
        {hasFlag('analytics') && <li>Analytics ✓</li>}
      </ul>
      <p>API Rate Limit: {getValue('rate_limit', '1000')}/hour</p>
    </div>
  );
};
```

### Example 4: User Traits

```tsx
import { identifyUser, setTrait } from '@/lib/flagsmith';

const onUserLogin = async (userId: string, email: string) => {
  // Identify user with initial traits
  await identifyUser(userId, {
    email: email,
    plan: 'premium',
    signupDate: new Date().toISOString(),
  });

  // Later, update individual traits
  await setTrait('last_login', Date.now());
};
```

### Example 5: Conditional Styling

```tsx
import { useFlag } from '@/hooks/useFlagsmith';

const Card = ({ children }) => {
  const useNewDesign = useFlag('new_card_design');

  return (
    <div className={`
      card
      ${useNewDesign ? 'shadow-lg rounded-xl' : 'shadow rounded'}
    `}>
      {children}
    </div>
  );
};
```

## 🎯 Real-World Use Cases

### A/B Testing
```tsx
const CTAButton = () => {
  const buttonVariant = useFlagValue<string>('cta_variant', 'blue');

  return (
    <button className={`btn-${buttonVariant}`}>
      Sign Up Now
    </button>
  );
};
```

### Progressive Rollout
```tsx
const NewCheckout = () => {
  const useNewCheckout = useFlag('new_checkout_flow');

  return useNewCheckout ? <CheckoutV2 /> : <CheckoutV1 />;
};
```

### Feature Kill Switch
```tsx
const AIAssistant = () => {
  const aiEnabled = useFlag('ai_assistant_enabled');

  if (!aiEnabled) {
    return <div>AI Assistant is temporarily unavailable</div>;
  }

  return <AIChat />;
};
```

## 🔧 Configuration

### Setting API Key

Users can set their Flagsmith API key via the settings dialog in the UI. The key is stored in localStorage and persists across sessions.

### Default Behavior

- When no API key is configured, the app loads demo data
- When an API key is set, the app connects to Flagsmith and fetches real flags
- Flags are cached for better performance
- Analytics are enabled by default

## 📊 Existing Feature Flags in the App

- `vip_card_treatment` - Adds special styling to change request cards
- Add your own flags in Flagsmith dashboard!

## 🐛 Debugging

View all active flags in the console:
```tsx
import { getAllFlags } from '@/lib/flagsmith';

console.log('All flags:', getAllFlags());
```

Or use the demo component:
```tsx
import { FeatureFlagDemo } from '@/components/FeatureFlagDemo';

// Add to any page
<FeatureFlagDemo />
```

## 📚 Additional Resources

- [Flagsmith Documentation](https://docs.flagsmith.com/)
- [Flagsmith React SDK](https://docs.flagsmith.com/clients/javascript)
- [Feature Flag Best Practices](https://docs.flagsmith.com/best-practice/overview)

## 🎨 Demo Component

A comprehensive demo component (`FeatureFlagDemo.tsx`) is included that shows all integration patterns. Import and use it to test your setup:

```tsx
import { FeatureFlagDemo } from '@/components/FeatureFlagDemo';

<FeatureFlagDemo />
```
