import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useFlag, useFlagValue, useFlags } from "@/hooks/useFlagsmith";
import { useFlagsmithContext } from "@/contexts/FlagsmithContext";

/**
 * Demo component showing various ways to use feature flags
 * This demonstrates best practices for integrating Flagsmith SDK
 */
export const FeatureFlagDemo = () => {
  // Example 1: Using the useFlag hook for boolean flags
  const showNewFeature = useFlag('show_new_feature');
  const enableBetaMode = useFlag('enable_beta_mode');

  // Example 2: Using useFlagValue for configuration values
  const maxItems = useFlagValue<number>('max_items', 10);
  const welcomeMessage = useFlagValue<string>('welcome_message', 'Welcome!');
  const buttonColor = useFlagValue<string>('button_color', 'blue');

  // Example 3: Using the context for more control
  const { isReady, isLoading, flags } = useFlagsmithContext();

  // Example 4: Using useFlags hook for multiple flags
  const { hasFlag, getValue } = useFlags();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">Loading feature flags...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feature Flags Demo</CardTitle>
        <CardDescription>
          Examples of using Flagsmith SDK in React components
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status */}
        <div>
          <h3 className="font-semibold mb-2">Flagsmith Status</h3>
          <Badge variant={isReady ? "default" : "secondary"}>
            {isReady ? "Connected" : "Not Connected"}
          </Badge>
        </div>

        {/* Boolean Flags */}
        <div>
          <h3 className="font-semibold mb-2">Boolean Flags</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm">Show New Feature:</span>
              <Badge variant={showNewFeature ? "default" : "secondary"}>
                {showNewFeature ? "Enabled" : "Disabled"}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Beta Mode:</span>
              <Badge variant={enableBetaMode ? "default" : "secondary"}>
                {enableBetaMode ? "Enabled" : "Disabled"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Configuration Values */}
        <div>
          <h3 className="font-semibold mb-2">Configuration Values</h3>
          <div className="space-y-2 text-sm">
            <div>Max Items: <code className="bg-secondary px-2 py-1 rounded">{maxItems}</code></div>
            <div>Welcome Message: <code className="bg-secondary px-2 py-1 rounded">{welcomeMessage}</code></div>
            <div>Button Color: <code className="bg-secondary px-2 py-1 rounded">{buttonColor}</code></div>
          </div>
        </div>

        {/* Conditional Rendering */}
        {showNewFeature && (
          <div className="p-4 bg-primary/10 rounded-lg">
            <p className="text-sm">🎉 This content only shows when 'show_new_feature' is enabled!</p>
          </div>
        )}

        {/* Using hasFlag from useFlags */}
        <div>
          <h3 className="font-semibold mb-2">Dynamic Flag Check</h3>
          <p className="text-sm text-muted-foreground">
            VIP Treatment: {hasFlag('vip_card_treatment') ? '✓ Active' : '✗ Inactive'}
          </p>
        </div>

        {/* All Flags (for debugging) */}
        {Object.keys(flags).length > 0 && (
          <div>
            <h3 className="font-semibold mb-2">All Flags ({Object.keys(flags).length})</h3>
            <div className="flex flex-wrap gap-1">
              {Object.keys(flags).slice(0, 5).map((key) => (
                <Badge key={key} variant="outline" className="text-xs">
                  {key}
                </Badge>
              ))}
              {Object.keys(flags).length > 5 && (
                <Badge variant="outline" className="text-xs">
                  +{Object.keys(flags).length - 5} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
