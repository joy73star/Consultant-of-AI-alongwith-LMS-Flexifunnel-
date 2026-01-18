# Consultant of AI with LMS & FlexiFunnel

An AI consulting platform integrated with Learning Management System and FlexiFunnel capabilities.

## Features

- 🤖 AI-powered consulting tools
- 📚 Integrated Learning Management System (LMS)
- 🎯 FlexiFunnel integration for sales optimization
- ⚡ Performance monitoring with Vercel Speed Insights
- 🚀 Deployed on Vercel with edge caching

## Quick Start

### Prerequisites

- Node.js 18+ or Bun
- npm, pnpm, yarn, or bun package manager
- A Vercel account (for deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/joy73star/Consultant-of-AI-alongwith-LMS-Flexifunnel-
   cd Consultant-of-AI-alongwith-LMS-Flexifunnel-
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   # or
   bun install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Vercel Speed Insights

This project includes Vercel Speed Insights for real-time performance monitoring.

### Enabling Speed Insights

1. **Log in to Vercel Dashboard**: Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. **Select Your Project**: Find and click on this project
3. **Navigate to Speed Insights Tab**: Click the Speed Insights tab
4. **Enable Monitoring**: Click the Enable button in the dialog

### Deployment

Deploy to Vercel with one command:

```bash
vercel deploy
```

After deployment:
- Speed Insights will automatically start collecting performance data
- Access metrics from your project's Speed Insights dashboard
- Data will be available after 24-48 hours of receiving traffic

### Performance Metrics

Speed Insights tracks:
- **Largest Contentful Paint (LCP)**: Loading performance
- **First Input Delay (FID)**: Interactivity
- **Cumulative Layout Shift (CLS)**: Visual stability
- **First Contentful Paint (FCP)**: Perceived load speed
- **Time to First Byte (TTFB)**: Server response time

For detailed information, see [SPEED_INSIGHTS.md](./SPEED_INSIGHTS.md)

## Project Structure

```
/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Speed Insights
│   └── page.tsx           # Home page
├── docs/                  # Documentation
│   └── SPEED_INSIGHTS_EXAMPLES.md
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
├── .gitignore             # Git ignore rules
├── README.md              # This file
└── SPEED_INSIGHTS.md      # Speed Insights guide
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: CSS (built-in Next.js)
- **Deployment**: Vercel
- **Performance**: Vercel Speed Insights

## Environment Variables

Create a `.env.local` file for environment-specific variables:

```bash
# Example environment variables
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Getting Help

- 📖 [Next.js Documentation](https://nextjs.org/docs)
- 🚀 [Vercel Documentation](https://vercel.com/docs)
- ⚡ [Speed Insights Guide](./SPEED_INSIGHTS.md)
- 📝 [Speed Insights Examples](./docs/SPEED_INSIGHTS_EXAMPLES.md)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using Next.js and Vercel Speed Insights**
