# ZenYC Zendesk App - Deployment Guide

## Overview

This guide covers deploying the ZenYC Zendesk app to both development and production environments.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Zendesk admin access (for production deployment)
- Git repository access

## Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 3. Development Mode Features

- Mock Zendesk data for testing
- Hot reload for development
- Console logging for debugging
- No Zendesk integration required

## Building for Zendesk

### 1. Build the App

```bash
npm run build:zendesk
```

This command:
- Builds the Next.js app to the `out` directory
- Copies all assets to the `assets` directory
- Prepares the app for Zendesk deployment

### 2. Verify Build Output

Check that the following files exist in the `assets` directory:
- `index.html` (main app file)
- `_next/` directory with built assets
- All required CSS and JavaScript files

## Zendesk Deployment

### 1. Upload to Zendesk

1. Go to your Zendesk admin panel
2. Navigate to **Apps** → **Manage** → **Private Apps**
3. Click **Upload private app**
4. Select the `manifest.json` file
5. Upload the `assets` folder contents

### 2. Install the App

1. After upload, click **Install** on your app
2. Choose **Ticket Sidebar** as the location
3. Configure any required parameters
4. Save the installation

### 3. Test the App

1. Open a ticket in Zendesk
2. Look for the ZenYC app in the right sidebar
3. Verify all functionality works correctly

## Production Configuration

### Environment Variables

Create a `.env.local` file for production:

```bash
# Production API endpoints (if different)
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.com

# App branding
NEXT_PUBLIC_APP_NAME=ZenYC Support Assistant
NEXT_PUBLIC_APP_VERSION=1.0.0

# Disable development mode
NEXT_PUBLIC_ZENDESK_DEV_MODE=false
```

### Build Optimization

For production builds, ensure:

1. **Minification**: Next.js handles this automatically
2. **Bundle Analysis**: Use `npm run build` to analyze bundle size
3. **Performance**: Monitor Core Web Vitals in Zendesk

## Troubleshooting

### Common Issues

#### Build Failures

```bash
# Clean build artifacts
npm run clean

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build:zendesk
```

#### Zendesk Integration Issues

1. **App not loading**: Check browser console for errors
2. **ZAF Client errors**: Verify Zendesk app framework version
3. **CORS issues**: Ensure app is running in Zendesk context

#### Performance Issues

1. **Slow loading**: Check bundle size with `npm run build`
2. **Memory leaks**: Monitor React component lifecycle
3. **API timeouts**: Adjust timeout values in config

### Debug Mode

Enable debug logging:

```typescript
// In src/config/index.ts
export const config = {
  debug: process.env.NODE_ENV === 'development',
  // ... other config
};
```

## Monitoring and Maintenance

### Health Checks

1. **App Loading**: Monitor app initialization success rate
2. **API Calls**: Track external API response times
3. **User Interactions**: Monitor button clicks and feature usage

### Updates

1. **Version Management**: Update version in `package.json` and `manifest.json`
2. **Rollback Plan**: Keep previous versions for quick rollback
3. **Testing**: Test updates in development before production

### Security

1. **API Security**: Use HTTPS for all external API calls
2. **Input Validation**: Sanitize all user inputs
3. **Dependencies**: Regularly update npm packages for security patches

## Support

For deployment issues:

1. Check the troubleshooting section above
2. Review browser console logs
3. Verify Zendesk app framework compatibility
4. Contact the ZenYC development team

## Appendix

### Build Scripts Reference

```bash
npm run dev          # Development server
npm run build        # Production build
npm run build:zendesk # Build for Zendesk deployment
npm run start        # Start production server
npm run lint         # Code linting
npm run type-check   # TypeScript checking
npm run clean        # Clean build artifacts
npm run preview      # Preview production build
```

### File Structure After Build

```
assets/
├── index.html           # Main app entry point
├── _next/              # Next.js assets
│   ├── static/         # Static files
│   └── ...            # Other build artifacts
└── manifest.json       # Zendesk manifest
```
