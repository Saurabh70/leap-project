# Netlify Deployment Guide

## Quick Deployment Steps

### 1. Prepare Your Code
- Ensure all changes are committed to Git
- Make sure `.env.local` is in `.gitignore` (it should be)

### 2. Push to GitHub/GitLab/Bitbucket
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 3. Deploy to Netlify

#### Option A: Deploy via Netlify Dashboard (Recommended for Demo)

1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository (GitHub/GitLab/Bitbucket)
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** 18 (or latest LTS)

5. **IMPORTANT: Add Environment Variable**
   - Go to Site settings → Environment variables
   - Add: `OPENAI_API_KEY` = `your_actual_openai_api_key`
   - Click "Save"

6. Click "Deploy site"

#### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

### 4. Verify Deployment

1. Check build logs for any errors
2. Visit your site URL (provided by Netlify)
3. Test the following:
   - Landing page loads
   - Onboarding form works
   - Profile analysis generates results
   - Counselor page displays profiles
   - All 3 AI buttons work (Detailed Analysis, Essay Questions, SOP)

## Environment Variables

**Required:**
- `OPENAI_API_KEY` - Your OpenAI API key

**Where to set:**
- Netlify Dashboard → Site settings → Environment variables
- Or in `netlify.toml` (not recommended for sensitive keys)

## Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Ensure all dependencies are in `package.json`
- Check build logs for specific errors

### API Routes Not Working
- Verify `OPENAI_API_KEY` is set in Netlify environment variables
- Check Netlify Functions logs
- Ensure API routes are in `app/api/` directory

### localStorage Not Working
- This is client-side only, should work fine
- Make sure you're testing in a real browser (not incognito if you need persistence)

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] Onboarding form submits successfully
- [ ] Profile analysis generates results
- [ ] Results page displays correctly
- [ ] Counselor page shows all 10 profiles
- [ ] Detailed Analysis button works
- [ ] Essay Questions button works
- [ ] SOP button works
- [ ] All AI responses display in formatted UI

## Demo Tips

1. **Test before demo:**
   - Complete a full onboarding flow
   - Generate all 3 AI outputs for at least one profile
   - Check that responses are formatted correctly

2. **Have backup:**
   - Keep local dev server running as backup
   - Have API key ready in case you need to update it

3. **Performance:**
   - First AI call may be slow (cold start)
   - Subsequent calls should be faster
   - Consider showing loading states clearly

## Support

If you encounter issues:
1. Check Netlify build logs
2. Check browser console for errors
3. Verify environment variables are set
4. Test API endpoints directly if needed

