# Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI
OPENAI_API_KEY=your_openai_api_key
```

**Note:** All data is stored locally in the browser's localStorage. No database setup is required.

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
leap-project/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── analyze-profile/
│   │   └── evaluations/[id]/
│   ├── onboard/           # Student onboarding form
│   ├── results/           # Results dashboard
│   ├── counselor/         # Counselor view (placeholder)
│   ├── layout.tsx
│   ├── page.tsx           # Landing page
│   └── globals.css
├── domain/                # Domain-layer logic
│   └── ai/                # AI analysis logic
│       ├── analyzer.ts
│       └── prompts.ts
├── lib/                   # Utilities and configurations
│   ├── validations/       # Zod schemas
│   └── utils.ts
└── types/                 # TypeScript type definitions
    └── analysis.ts
```

## Data Storage

All evaluations are stored in the browser's localStorage:
- Each evaluation is stored with key: `evaluation_<evaluationId>`
- A list of all evaluation IDs is stored in `evaluationIds`
- The current evaluation ID is stored in `currentEvaluationId`

**Note:** Data is stored locally and will be cleared if the user clears their browser data.

## Next Steps

1. **Testing**: Add unit and integration tests
2. **Error Handling**: Enhance error handling and user feedback
3. **UI/UX**: Refine styling and add animations
4. **Performance**: Add caching and optimize API calls
5. **Monitoring**: Set up error tracking and analytics
6. **Data Export**: Add ability to export evaluations as PDF/JSON
7. **Data Import**: Add ability to import previous evaluations

## TODO Items

See inline TODO comments throughout the codebase for enhancement opportunities:
- Rate limiting
- Caching strategies
- Authentication/authorization
- Enhanced error handling
- Counselor features
- Analytics and reporting

