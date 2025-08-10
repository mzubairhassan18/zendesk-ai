export const config = {
  // API Configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
    timeout: 10000,
  },
  
  // Zendesk Configuration
  zendesk: {
    devMode: process.env.NEXT_PUBLIC_ZENDESK_DEV_MODE === 'true',
    mockTicketEmail: process.env.NEXT_PUBLIC_MOCK_TICKET_EMAIL || 'Sincere@april.biz',
    frameworkVersion: '2.0',
  },
  
  // App Configuration
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || 'ZenYC Zendesk App',
    version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
    maxDescriptionLength: 150,
    maxPostsToShow: 3,
  },
  
  // UI Configuration
  ui: {
    toastDuration: 3000,
    skeletonRows: 3,
  },
} as const;
