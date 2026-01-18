# Vercel Speed Insights Integration Guide

This project has been configured with Vercel Speed Insights for performance monitoring. This document explains how Speed Insights is set up and how to use it.

## What is Vercel Speed Insights?

Vercel Speed Insights is a web performance monitoring tool that helps you track and understand your application's performance metrics in production. It captures real user monitoring (RUM) data and provides insights into your Core Web Vitals.

## Setup in This Project

### 1. Package Installation

The `@vercel/speed-insights` package has been added to the project dependencies in `package.json`:

```json
"@vercel/speed-insights": "^1.3.1"
```

### 2. App Configuration

This project uses **Next.js App Router** (modern approach). Speed Insights has been integrated into the root layout:

**File:** `app/layout.tsx`

```tsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

The `<SpeedInsights />` component is placed near the bottom of the body tag, which is the recommended approach for optimal performance tracking.

## Getting Started

### Prerequisites

- A Vercel account ([sign up for free](https://vercel.com/signup))
- The Vercel CLI installed

### Installation Steps

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   # or
   pnpm install -g vercel
   # or
   yarn global add vercel
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Enable Speed Insights on Vercel Dashboard**:
   - Go to your [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project
   - Navigate to the **Speed Insights** tab
   - Click **Enable**

4. **Deploy to Vercel**:
   ```bash
   vercel deploy
   ```

5. **View Your Metrics**:
   - Once deployed, users visit your site
   - After a few days of traffic, metrics will appear in the Speed Insights dashboard
   - Navigate to your project's **Speed Insights** tab to view detailed performance data

## Features Tracked

Speed Insights automatically tracks several key metrics:

- **Largest Contentful Paint (LCP)**: Measures loading performance
- **First Input Delay (FID)**: Measures interactivity
- **Cumulative Layout Shift (CLS)**: Measures visual stability
- **First Contentful Paint (FCP)**: Measures perceived load speed
- **Time to First Byte (TTFB)**: Measures server response time

## Advanced Configuration

### Removing Sensitive Information from URLs

You can optionally prevent sensitive information from being sent to Vercel by implementing a `beforeSend` callback. Add this to your layout or create a custom component:

```tsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.speedInsightsBeforeSend = function(data) {
                // Remove query parameters containing sensitive info
                if (data.url) {
                  data.url = data.url.split('?')[0];
                }
                return data;
              };
            `,
          }}
        />
      </body>
    </html>
  );
}
```

### Custom Route Tracking (Pages Router)

For Next.js versions before 13.5, use the React version and pass the pathname:

```tsx
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useRouter } from "next/router";

export default function Page() {
  const router = useRouter();
  return <SpeedInsights route={router.pathname} />;
}
```

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with SpeedInsights
│   └── page.tsx            # Home page
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
├── .gitignore              # Git ignore rules
└── SPEED_INSIGHTS.md       # This file
```

## Verification

After deployment, you can verify that Speed Insights is working:

1. Deploy your application to Vercel
2. Check that `/_vercel/speed-insights/script.js` is loaded in the page source
3. Open browser DevTools and check the Network tab
4. You should see requests to `/_vercel/speed-insights/*` endpoints

## Performance Best Practices

While Speed Insights tracks metrics, follow these practices to improve performance:

1. **Optimize Images**: Use Next.js Image component or modern formats
2. **Code Splitting**: Use dynamic imports for large components
3. **Lazy Loading**: Implement intersection observer for below-fold content
4. **Minimize JavaScript**: Remove unused code and dependencies
5. **Server-Side Rendering**: Use SSR for critical content
6. **Caching**: Configure appropriate cache headers
7. **CDN**: Ensure assets are served from edge locations

## Privacy and Compliance

Vercel Speed Insights is designed with privacy in mind:

- No personally identifiable information (PII) is collected
- Complies with GDPR, CCPA, and other privacy regulations
- Data is only sent with user consent (via dashboard settings)
- See [Privacy Policy](https://vercel.com/legal/privacy-policy) for details

## Troubleshooting

### Speed Insights Script Not Loading

If `/_vercel/speed-insights/script.js` isn't loading:

1. Ensure Speed Insights is enabled in your Vercel dashboard
2. Re-deploy your application
3. Clear browser cache (or use incognito window)
4. Check that you're on the latest version of `@vercel/speed-insights`

### No Data Appearing in Dashboard

- Wait 24-48 hours after deployment for initial data
- Ensure your site is receiving traffic
- Check that Speed Insights is enabled in your project settings
- Verify that the component/function is properly imported

### Component/Function Not Recognized

Update the package to the latest version:

```bash
npm install @vercel/speed-insights@latest
```

## Next Steps

- [Learn about Speed Insights Metrics](https://vercel.com/docs/speed-insights/metrics)
- [Explore Advanced Configuration](https://vercel.com/docs/speed-insights/package)
- [Check Pricing and Limits](https://vercel.com/docs/speed-insights/limits-and-pricing)
- [Read Privacy Documentation](https://vercel.com/docs/speed-insights/privacy-policy)

## Support

For issues or questions:

- Check the [Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- Visit [Vercel Community](https://vercel.community/)
- Contact [Vercel Support](https://vercel.com/support)

---

**Last Updated**: January 2026
**Framework**: Next.js 14 (App Router)
**Speed Insights Version**: ^1.3.1
