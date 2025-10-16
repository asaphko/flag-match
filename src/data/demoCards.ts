import { ChangeRequest } from '@/types/flagsmith';

export const demoChangeRequests: ChangeRequest[] = [
  {
    id: 'demo-1',
    title: 'Enable Dark Mode for All Users',
    description: 'Rolling out the new dark mode theme to 100% of users after successful beta testing. This includes updated color schemes across all components and improved contrast ratios for accessibility.',
    feature_states: [
      {
        feature: {
          name: 'dark_mode',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'theme_switcher',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T14:30:00Z',
    user: {
      email: 'sarah.johnson@company.com',
      first_name: 'Sarah',
      last_name: 'Johnson',
    },
  },
  {
    id: 'demo-2',
    title: 'Increase API Rate Limit for Premium Users',
    description: 'Updating the rate limit configuration for premium tier customers from 1000 to 5000 requests per minute based on increased demand and infrastructure capacity.',
    feature_states: [
      {
        feature: {
          name: 'premium_rate_limit',
          type: 'MULTIVARIATE',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T13:45:00Z',
    user: {
      email: 'michael.chen@company.com',
      first_name: 'Michael',
      last_name: 'Chen',
    },
  },
  {
    id: 'demo-3',
    title: 'Disable Legacy Payment Gateway',
    description: 'Deprecating the old payment gateway after successful migration to the new payment processor. All transactions have been moved to the new system.',
    feature_states: [
      {
        feature: {
          name: 'legacy_payment_gateway',
          type: 'FLAG',
        },
        enabled: false,
      },
      {
        feature: {
          name: 'new_payment_processor',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T12:20:00Z',
    user: {
      email: 'emily.rodriguez@company.com',
      first_name: 'Emily',
      last_name: 'Rodriguez',
    },
  },
  {
    id: 'demo-4',
    title: 'Enable AI-Powered Search Suggestions',
    description: 'Activating machine learning-based search suggestions to improve user search experience. The model has been trained on 6 months of search data and shows 40% improvement in result relevance.',
    feature_states: [
      {
        feature: {
          name: 'ai_search_suggestions',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'search_analytics',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'ml_model_v2',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T11:00:00Z',
    user: {
      email: 'alex.thompson@company.com',
      first_name: 'Alex',
      last_name: 'Thompson',
    },
  },
  {
    id: 'demo-5',
    title: 'Launch Mobile App Push Notifications',
    description: 'Enabling push notifications for mobile app users. This includes order updates, promotional messages, and important account alerts with granular user preferences.',
    feature_states: [
      {
        feature: {
          name: 'mobile_push_notifications',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'notification_preferences',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T10:15:00Z',
    user: {
      email: 'priya.patel@company.com',
      first_name: 'Priya',
      last_name: 'Patel',
    },
  },
  {
    id: 'demo-6',
    title: 'Reduce Session Timeout for Security',
    description: 'Decreasing session timeout from 24 hours to 8 hours for enhanced security compliance. This aligns with new security audit recommendations.',
    feature_states: [
      {
        feature: {
          name: 'session_timeout',
          type: 'MULTIVARIATE',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T09:30:00Z',
    user: {
      email: 'james.wilson@company.com',
      first_name: 'James',
      last_name: 'Wilson',
    },
  },
  {
    id: 'demo-7',
    title: 'Enable Real-Time Collaboration Features',
    description: 'Activating real-time collaboration tools including live cursors, presence indicators, and simultaneous editing. Built on WebSocket infrastructure with 99.9% uptime.',
    feature_states: [
      {
        feature: {
          name: 'real_time_collaboration',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'presence_indicators',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'live_cursors',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'websocket_connection',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-15T08:45:00Z',
    user: {
      email: 'lisa.anderson@company.com',
      first_name: 'Lisa',
      last_name: 'Anderson',
    },
  },
  {
    id: 'demo-8',
    title: 'Disable Beta Analytics Dashboard',
    description: 'Turning off the beta analytics dashboard after discovering performance issues. Development team needs to optimize queries before re-launch.',
    feature_states: [
      {
        feature: {
          name: 'beta_analytics_dashboard',
          type: 'FLAG',
        },
        enabled: false,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-14T16:20:00Z',
    user: {
      email: 'david.kim@company.com',
      first_name: 'David',
      last_name: 'Kim',
    },
  },
  {
    id: 'demo-9',
    title: 'Enable Two-Factor Authentication Default',
    description: 'Making 2FA the default security setting for all new user accounts. Existing users will receive prompts to enable it with a 30-day grace period.',
    feature_states: [
      {
        feature: {
          name: 'two_factor_auth_default',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'security_prompts',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-14T15:00:00Z',
    user: {
      email: 'rachel.martinez@company.com',
      first_name: 'Rachel',
      last_name: 'Martinez',
    },
  },
  {
    id: 'demo-10',
    title: 'Launch Referral Program with Rewards',
    description: 'Activating the new customer referral program with tiered rewards. Users can earn credits for successful referrals, with bonus multipliers for premium members.',
    feature_states: [
      {
        feature: {
          name: 'referral_program',
          type: 'FLAG',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'referral_rewards',
          type: 'MULTIVARIATE',
        },
        enabled: true,
      },
      {
        feature: {
          name: 'rewards_dashboard',
          type: 'FLAG',
        },
        enabled: true,
      },
    ],
    committed_at: null,
    committed_by: null,
    created_at: '2025-10-14T14:30:00Z',
    user: {
      email: 'tom.nguyen@company.com',
      first_name: 'Tom',
      last_name: 'Nguyen',
    },
  },
];
