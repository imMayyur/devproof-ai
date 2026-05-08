# DevProof AI

AI-powered developer intelligence platform that analyzes GitHub profiles and generates engineering skill reports, developer scores, and shareable public profiles.

**Live:** [devproof-ai.mayyur.com](https://devproof-ai.mayyur.com)

## Features

- **GitHub OAuth** — Login with GitHub, fetch real profile and repository data
- **AI Analysis Engine** — Algorithmic scoring across 9 engineering dimensions
- **Developer Scores** — Backend, frontend, architecture, clean code, collaboration, open source, consistency, devops, problem solving
- **Seniority Estimation** — Junior to Principal with confidence percentage
- **Public Profiles** — Shareable developer pages at `/u/username`
- **Social Share Cards** — Dynamic OG images for viral sharing
- **Billing** — Razorpay integration (UPI, cards, netbanking)
- **Usage Limits** — Free tier (3 analyses/month), Pro (unlimited)
- **Premium UI** — Dark theme, glassmorphism, gradient glows, Framer Motion animations

## Tech Stack

| Layer      | Technology                 |
| ---------- | -------------------------- |
| Framework  | Next.js 16 (App Router)    |
| Language   | TypeScript                 |
| Styling    | TailwindCSS + shadcn/ui    |
| Animations | Framer Motion              |
| Auth       | NextAuth v5 (GitHub OAuth) |
| Payments   | Razorpay                   |
| Database   | Supabase (optional)        |
| OG Images  | next/og (Edge)             |

## Getting Started

### Prerequisites

- Node.js 20+
- GitHub OAuth App ([create one](https://github.com/settings/developers))

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Fill in your credentials in .env.local

# Run development server
npm run dev
```

App runs at [http://localhost:3001](http://localhost:3001)

### Environment Variables

```env
# Required
AUTH_SECRET=<openssl rand -base64 32>
AUTH_GITHUB_ID=<GitHub OAuth Client ID>
AUTH_GITHUB_SECRET=<GitHub OAuth Client Secret>
NEXTAUTH_URL=http://localhost:3001
AUTH_TRUST_HOST=true

# Optional - AI (Google Gemini free tier)
GEMINI_API_KEY=<from https://aistudio.google.com/apikey>

# Optional - Payments (Razorpay)
RAZORPAY_KEY_ID=<from Razorpay dashboard>
RAZORPAY_KEY_SECRET=<from Razorpay dashboard>
NEXT_PUBLIC_RAZORPAY_KEY_ID=<same as RAZORPAY_KEY_ID>
RAZORPAY_PLAN_PRO=<subscription plan ID>
RAZORPAY_PLAN_RECRUITER=<subscription plan ID>

# Optional - Database (Supabase)
NEXT_PUBLIC_SUPABASE_URL=<project URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

### GitHub OAuth Setup

1. Go to https://github.com/settings/developers
2. Create a new OAuth App
3. Set Homepage URL: `http://localhost:3001`
4. Set Callback URL: `http://localhost:3001/api/auth/callback/github`
5. Copy Client ID and Client Secret to `.env.local`

## Project Structure

```
src/
├── app/                    # Pages and API routes
│   ├── api/analyze/        # AI analysis endpoint
│   ├── api/auth/           # NextAuth handlers
│   ├── api/razorpay/       # Payment endpoints
│   ├── api/share-card/     # OG image generation
│   ├── billing/            # Billing management
│   ├── dashboard/          # Main dashboard
│   ├── login/              # Auth page
│   ├── pricing/            # Pricing page
│   ├── settings/           # Account settings
│   └── u/[username]/       # Public profiles
├── components/
│   ├── dashboard/          # Dashboard UI (19 components)
│   ├── landing/            # Landing page sections
│   ├── pricing/            # Pricing page components
│   ├── public/             # Public profile view
│   ├── shared/             # Reusable components
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── ai-analysis.ts      # Scoring engine
│   ├── auth.ts             # NextAuth config
│   ├── github.ts           # GitHub API (authenticated)
│   ├── github-public.ts    # GitHub API (public)
│   ├── permissions.ts      # Feature gating & usage
│   ├── razorpay.ts         # Payment config
│   ├── reports.ts          # Report persistence
│   └── supabase.ts         # Database client
├── providers/              # Session provider
└── types/                  # TypeScript interfaces
```

## Deployment

### Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Set root directory to `apps/web`
4. Add environment variables
5. Deploy

### Production Environment Variables

```env
AUTH_SECRET=<generate new secret>
AUTH_GITHUB_ID=<your GitHub OAuth ID>
AUTH_GITHUB_SECRET=<your GitHub OAuth secret>
NEXTAUTH_URL=https://devproof-ai.mayyur.com
AUTH_TRUST_HOST=true
```

Update GitHub OAuth callback URL to:

```
https://devproof-ai.mayyur.com/api/auth/callback/github
```

## Plans

| Feature               | Free    | Pro (₹999/mo) | Recruiter (₹3,999/mo) |
| --------------------- | ------- | ------------- | --------------------- |
| AI Analyses           | 3/month | Unlimited     | Unlimited             |
| Public Profile        | ✓       | ✓             | ✓                     |
| Advanced Insights     | —       | ✓             | ✓                     |
| Architecture Analysis | —       | ✓             | ✓                     |
| Role Recommendations  | —       | ✓             | ✓                     |
| PDF Export            | —       | ✓             | ✓                     |
| Team Dashboard        | —       | —             | ✓                     |
| Candidate Comparison  | —       | —             | ✓                     |
| AI Hiring Signals     | —       | —             | ✓                     |

## License

Private — All rights reserved.
