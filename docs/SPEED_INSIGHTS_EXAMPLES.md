# Speed Insights - Custom Hook Example

If you want to create a custom hook or wrapper for Speed Insights, here's an example:

## Custom Hook Implementation

Create a file `hooks/useSpeedInsights.ts`:

```typescript
import { useEffect } from 'react';

export function useSpeedInsights() {
  useEffect(() => {
    // Custom logic for Speed Insights can go here
    console.log('Speed Insights initialized');
  }, []);
}
```

## Using in a Component

```tsx
'use client';

import { useSpeedInsights } from '@/hooks/useSpeedInsights';

export function MyComponent() {
  useSpeedInsights();
  return <div>Component with Speed Insights</div>;
}
```

## beforeSend Implementation

To filter or modify data before sending to Vercel, add this to your layout:

```tsx
'use client';

import { useEffect } from 'react';

export function SpeedInsightsConfig() {
  useEffect(() => {
    window.speedInsightsBeforeSend = (data: any) => {
      // Remove sensitive query parameters
      if (data.url) {
        data.url = data.url.replace(/[?&]token=[^&]*/g, '');
        data.url = data.url.replace(/[?&]apiKey=[^&]*/g, '');
      }
      return data;
    };
  }, []);

  return null;
}
```

Then import and use in your layout:

```tsx
import { SpeedInsightsConfig } from './speed-insights-config';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SpeedInsightsConfig />
        {children}
      </body>
    </html>
  );
}
```
