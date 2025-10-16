import { useState, useEffect } from "react";
import { ChangeRequestCard } from "@/components/ChangeRequestCard";
import { ActionButtons } from "@/components/ActionButtons";
import { SettingsDialog } from "@/components/SettingsDialog";
import { ChangeRequest, SwipeAction } from "@/types/flagsmith";
import { storage } from "@/lib/storage";
import { initializeFlagsmith } from "@/lib/flagsmith";
import {
  fetchChangeRequests as fetchChangeRequestsApi,
  approveChangeRequest,
  rejectChangeRequest,
  hasAdminApiKey
} from "@/lib/flagsmithApi";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { demoChangeRequests } from "@/data/demoCards";

const Index = () => {
  const [changeRequests, setChangeRequests] = useState<ChangeRequest[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeAnimation, setSwipeAnimation] = useState<SwipeAction | null>(null);

  const fetchChangeRequests = async (apiKey: string) => {
    setLoading(true);
    try {
      await initializeFlagsmith(apiKey);

      // Fetch change requests using the API utility
      const requests = await fetchChangeRequestsApi({
        environmentKey: apiKey,
      });

      const skipped = storage.getSkippedRequests();

      // Filter out skipped requests
      const filtered = requests.filter(
        (cr: ChangeRequest) => !skipped.includes(cr.id)
      );

      setChangeRequests(filtered);
      setCurrentIndex(0);

      if (filtered.length === 0) {
        toast.info('No change requests available');
      }
    } catch (error) {
      console.error('Error fetching change requests:', error);
      toast.error('Failed to fetch change requests. Check your API keys.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const apiKey = storage.getApiKey();
    if (apiKey && apiKey !== null) {
      fetchChangeRequests(apiKey);
    } else {
      // Load demo data when no API key is configured
      setChangeRequests(demoChangeRequests);
      setLoading(false);
    }
  }, []);

  const handleAction = async (action: SwipeAction) => {
    if (isAnimating || currentIndex >= changeRequests.length) return;

    setIsAnimating(true);
    setSwipeAnimation(action);

    const currentRequest = changeRequests[currentIndex];
    const adminKeyAvailable = hasAdminApiKey();

    // Add delay for animation to start
    setTimeout(async () => {
      try {
        if (action === 'approve') {
          if (adminKeyAvailable) {
            // Make actual API call to approve
            await approveChangeRequest(currentRequest.id);
            toast.success(`Approved: ${currentRequest.title}`);
          } else {
            // Demo mode - just show success
            toast.success(`Approved: ${currentRequest.title} (Demo mode)`);
          }
        } else if (action === 'reject') {
          if (adminKeyAvailable) {
            // Make actual API call to reject
            await rejectChangeRequest(currentRequest.id);
            toast.error(`Rejected: ${currentRequest.title}`);
          } else {
            // Demo mode - just show rejection
            toast.error(`Rejected: ${currentRequest.title} (Demo mode)`);
          }
        } else if (action === 'skip') {
          storage.addSkippedRequest(currentRequest.id);
          toast.info(`Skipped: ${currentRequest.title}`);
        }

        // Move to next card after action completes
        setTimeout(() => {
          setCurrentIndex((prev) => prev + 1);
          setSwipeAnimation(null);
          setIsAnimating(false);
        }, 400);
      } catch (error) {
        console.error(`Failed to ${action} change request:`, error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Failed to ${action}: ${errorMessage}`);
        setSwipeAnimation(null);
        setIsAnimating(false);
      }
    }, 100);
  };

  const currentRequest = changeRequests[currentIndex];
  const hasRequests = changeRequests.length > 0;
  const apiKey = storage.getApiKey();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              FlagSwipe
            </h1>
            <p className="text-sm text-muted-foreground">
              Release Management Made Easy
            </p>
          </div>
          <SettingsDialog onApiKeyChange={fetchChangeRequests} />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        {loading ? (
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Loading change requests...</p>
          </div>
        ) : !hasRequests || currentIndex >= changeRequests.length ? (
          <div className="text-center space-y-4 max-w-md">
            <div className="w-20 h-20 rounded-full bg-gradient-primary mx-auto flex items-center justify-center">
              <span className="text-4xl">🎉</span>
            </div>
            <h2 className="text-2xl font-bold">All Done!</h2>
            <p className="text-muted-foreground">
              No more change requests to review
            </p>
          </div>
        ) : (
          <div className="w-full max-w-md">
            <div className="relative mb-4 text-center">
              <span className="text-sm text-muted-foreground">
                {currentIndex + 1} / {changeRequests.length}
              </span>
            </div>
            
            <div className="relative h-[600px] perspective-1000">
              <div
                className={`
                  absolute inset-0 transition-all duration-400
                  ${swipeAnimation === 'reject' ? 'animate-swipe-left' : ''}
                  ${swipeAnimation === 'approve' ? 'animate-swipe-right' : ''}
                  ${swipeAnimation === 'skip' ? 'animate-swipe-up' : ''}
                  ${!swipeAnimation ? 'animate-slide-in' : ''}
                `}
              >
                <ChangeRequestCard changeRequest={currentRequest} />
              </div>
            </div>

            <ActionButtons
              onReject={() => handleAction('reject')}
              onApprove={() => handleAction('approve')}
              onSkip={() => handleAction('skip')}
              disabled={isAnimating}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
