# ZenYC Zendesk App

A smart Zendesk sidebar app that enhances customer support by providing AI-powered reply suggestions and customer insights.

## Features

- **Ticket Information Display**: Shows requester email, subject, and description
- **Customer Profile**: Fetches and displays customer details from external API
- **Recent Posts**: Shows the last 3 posts by the customer (configurable)
- **Smart Reply Generation**: Creates contextual reply drafts based on ticket and customer data
- **Tone Selection**: Choose between "Friendly" and "Concise" reply styles
- **Copy to Clipboard**: Easy copying of generated replies with toast notifications
- **Refresh Functionality**: Update data and regenerate replies with loading states
- **Error Handling**: Graceful error handling with retry options and error boundaries
- **Loading States**: Skeleton loaders, spinners, and loading indicators
- **Toast Notifications**: User feedback for actions like copy to clipboard
- **Cross-Platform Build**: Automated build process for Zendesk deployment
- **Configuration Management**: Centralized app settings and environment variables

## Project Structure

```
zenyc-zendesk-app/
├── assets/
│   └── index.html          # Main Zendesk app (ready to use)
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles and Tailwind CSS
│   │   └── page.tsx        # Main Next.js page
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── toast.tsx
│   │   │   └── spinner.tsx
│   │   ├── ZenYCApp.tsx    # Main app component
│   │   ├── TicketInfo.tsx  # Ticket information display
│   │   ├── CustomerInfo.tsx # Customer profile display
│   │   ├── PostsList.tsx   # Recent posts display
│   │   ├── ReplyDraft.tsx  # Reply draft with tone selection
│   │   ├── ActionButtons.tsx # Action buttons
│   │   └── ErrorBoundary.tsx # Error boundary component
│   ├── services/
│   │   ├── api.ts          # API service for external data
│   │   ├── replyGenerator.ts # Reply generation logic
│   │   └── zendeskClient.ts # Zendesk ZAF client integration
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── lib/
│   │   └── utils.ts        # Utility functions
│   └── config/
│       └── index.ts        # App configuration
├── scripts/
│   └── copy-assets.js      # Build script for Zendesk assets
├── manifest.json           # Zendesk app manifest
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Quick Start

### Option 1: Use the Ready HTML File (Recommended)

1. The `assets/index.html` file is ready to use immediately
2. Upload it to your Zendesk app or test it locally
3. No build process required

### Option 2: Build with Next.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Zendesk Integration

### Manifest Configuration

The app is configured as a ticket sidebar app with:
- **Location**: `ticket_sidebar`
- **Framework Version**: ZAF v2
- **Parameters**: Tone selection (Friendly/Concise)

### ZAF Client Integration

The app automatically detects if it's running in Zendesk:
- **In Zendesk**: Uses ZAFClient to read ticket data
- **Development**: Falls back to mock data for testing

## API Integration

### JSONPlaceholder API

The app fetches data from `jsonplaceholder.typicode.com`:
- **Users**: Search by email to find customer profiles
- **Posts**: Get recent posts by user ID

### Data Flow

1. Read ticket data from Zendesk
2. Fetch customer profile by email
3. Retrieve recent posts by user ID
4. Generate contextual reply draft
5. Display all information in organized cards

## Reply Generation

### Smart Reply Logic

The app generates replies based on:
- Ticket subject and description
- Customer name, company, and location
- Recent activity context
- Selected tone (Friendly/Concise)

### Tone Options

- **Friendly**: Warm, helpful, and detailed responses
- **Concise**: Professional, direct, and efficient responses

## UI Components

### shadcn/ui Integration

The app uses shadcn/ui components for a consistent design:
- **Card**: Information containers
- **Button**: Action buttons with variants
- **Badge**: Status indicators
- **Skeleton**: Loading states

### Responsive Design

- Optimized for Zendesk sidebar (narrow width)
- Mobile-friendly layout
- Clean, modern interface

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Modern browser with ES6+ support

### Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Build for Zendesk deployment
npm run build:zendesk

# Type checking
npm run type-check

# Linting
npm run lint

# Clean build artifacts
npm run clean

# Preview production build
npm run preview
```

### Environment Variables

No environment variables required - the app uses public APIs for development.

## Testing

### Local Testing

1. Open `assets/index.html` in a browser
2. The app will run in development mode with mock data
3. Test all functionality without Zendesk integration

### Zendesk Testing

1. Upload the app to your Zendesk instance
2. Install in the ticket sidebar
3. Test with real ticket data

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Security

- No sensitive data stored locally
- Uses HTTPS for API calls
- Follows Zendesk security guidelines
- XSS protection through proper escaping

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure the app is running in Zendesk or use a CORS proxy
2. **API Failures**: Check network connectivity and API availability
3. **ZAF Client Issues**: Verify Zendesk app framework version

### Debug Mode

Open browser console to see detailed logs and error messages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary to ZenYC Team.

## Support

For support and questions, contact the ZenYC development team.
