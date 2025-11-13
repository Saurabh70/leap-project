# Leap Project - AI-Driven Admissions Counseling

An AI-powered webapp that automates personalized college admissions evaluations for students.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- localStorage (Client-side data storage)
- OpenAI API

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key
```

**Note:** All data is stored locally in the browser's localStorage. No database setup is required.

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

- `/app` - Next.js App Router pages
- `/lib` - Utility functions and configurations
- `/domain` - Domain-layer AI logic
- `/types` - TypeScript type definitions
- `/components` - Reusable React components

