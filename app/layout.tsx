import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  title: "AI Consultant with LMS & FlexiFunnel",
  description: "Empowering AI consulting with integrated learning management system",
};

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
