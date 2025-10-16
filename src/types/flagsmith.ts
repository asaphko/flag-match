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
}

export type SwipeAction = 'approve' | 'reject' | 'skip';
