export interface ChangeRequest {
  id: string;
  title: string;
  description: string;
  feature_states: Array<{
    feature: {
      name: string;
      type: string;
    };
    enabled: boolean;
  }>;
  committed_at: string | null;
  committed_by: string | null;
  created_at: string;
  user: {
    email: string;
    first_name: string;
    last_name: string;
  };
  _metadata?: {
    organizationId: string;
    organizationName: string;
    projectId: string;
    projectName: string;
    environmentId: string;
    environmentName: string;
    environmentApiKey: string;
  };
}

export type SwipeAction = 'approve' | 'reject' | 'skip';
