# Quick Start Guide

## 🚀 Local Setup Instructions

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React
- TypeScript
- TailwindCSS
- OpenAI SDK
- Form validation libraries

### Step 2: Environment Variables

The `.env.local` file has already been created with your OpenAI API key. 

**⚠️ Security Note:** The API key is already configured. Make sure `.env.local` is in your `.gitignore` (it should be) to avoid committing it to version control.

### Step 3: Start the Development Server

Run the development server:

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
- Ready in 2.3s
```

### Step 4: Open in Browser

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the landing page!

## 📝 How to Use

1. **Landing Page** (`/`)
   - Click "Start Your Evaluation" to begin

2. **Onboarding Form** (`/onboard`)
   - Fill in your profile details:
     - GPA (0-4.0)
     - Test scores (SAT, ACT, TOEFL, IELTS, GRE, GMAT)
     - Academic goals
     - Budget
     - Preferred countries
     - Internships and extracurriculars
   - Click "Get My Evaluation"

3. **Results Page** (`/results`)
   - View your personalized analysis:
     - Readiness score
     - Strengths and weaknesses
     - College shortlist (safe, fit, ambitious)
     - Action plan
   - All data is saved in your browser's localStorage

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📁 Project Structure

```
leap-project/
├── app/                    # Next.js pages
│   ├── api/               # API routes
│   │   └── analyze-profile/  # AI analysis endpoint
│   ├── onboard/           # Student form
│   ├── results/           # Results dashboard
│   ├── counselor/         # Counselor view (placeholder)
│   └── page.tsx           # Landing page
├── domain/                # Business logic
│   └── ai/                # AI analysis
│       ├── analyzer.ts    # OpenAI integration
│       └── prompts.ts     # Prompt templates
├── lib/                   # Utilities
│   └── validations/       # Form validation schemas
└── types/                 # TypeScript types
```

## 🔧 Configuration

### OpenAI Model

The app is configured to use **GPT-4o** (the latest available model). 

To change the model, edit `domain/ai/analyzer.ts`:
```typescript
model: 'gpt-4o', // Change this to any OpenAI model
```

Available models:
- `gpt-4o` (recommended - latest and most capable)
- `gpt-4-turbo`
- `gpt-4`
- `gpt-3.5-turbo` (faster, cheaper, less capable)

### Data Storage

All evaluations are stored in **localStorage**:
- Key format: `evaluation_<evaluationId>`
- List of IDs: `evaluationIds`
- Current evaluation: `currentEvaluationId`

To clear all data:
```javascript
// Run in browser console
localStorage.clear()
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is busy:
```bash
# Use a different port
npm run dev -- -p 3001
```

### OpenAI API Errors

If you see API errors:
1. Check your API key in `.env.local`
2. Verify you have credits in your OpenAI account
3. Check the browser console for detailed error messages

### Module Not Found

If you see module errors:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🎯 Next Steps

1. **Test the flow**: Fill out a sample profile and see the AI analysis
2. **Customize prompts**: Edit `domain/ai/prompts.ts` to refine AI responses
3. **Add features**: Check TODO comments throughout the codebase
4. **Style updates**: Modify Tailwind classes in components

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

Happy coding! 🎉

