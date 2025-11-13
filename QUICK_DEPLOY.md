# 🚀 Quick Netlify Deployment - Demo Ready

## ⚡ Fast Track (5 minutes)

### Step 1: Install Netlify Plugin (if needed)
```bash
npm install --save-dev @netlify/plugin-nextjs
```

### Step 2: Push to GitHub
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

### Step 3: Deploy on Netlify

1. **Go to:** https://app.netlify.com
2. **Click:** "Add new site" → "Import an existing project"
3. **Connect:** Your GitHub/GitLab/Bitbucket repository
4. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18` (or latest LTS)

5. **⚠️ CRITICAL - Add Environment Variable:**
   - Click "Show advanced" → "New variable"
   - **Name:** `OPENAI_API_KEY`
   - **Value:** Your actual OpenAI API key
   - Click "Save"

6. **Deploy:** Click "Deploy site"

### Step 4: Wait for Build
- First build takes 3-5 minutes
- Watch the build logs for any errors
- Site will be live at: `https://your-site-name.netlify.app`

## ✅ Pre-Deployment Checklist

- [ ] All code committed and pushed to Git
- [ ] `OPENAI_API_KEY` ready to add in Netlify
- [ ] Tested locally with `npm run build`
- [ ] No TypeScript errors
- [ ] All dependencies in `package.json`

## 🧪 Test After Deployment

1. **Landing Page:** Should load at your Netlify URL
2. **Onboarding:** Fill form and submit
3. **Results Page:** Should show analysis
4. **Counselor Page:** Should show 10 profiles
5. **AI Buttons:** Test all 3 buttons (Detailed Analysis, Essay Questions, SOP)

## 🐛 Common Issues & Fixes

### Build Fails
- **Error:** "Cannot find module"
  - **Fix:** Run `npm install` locally, commit `package-lock.json`
  
- **Error:** TypeScript errors
  - **Fix:** Run `npm run lint` locally and fix errors

### API Not Working
- **Error:** "Failed to analyze profile"
  - **Fix:** Check `OPENAI_API_KEY` is set correctly in Netlify environment variables
  - **Fix:** Verify API key is valid and has credits

### Site Loads But Features Don't Work
- **Fix:** Check browser console for errors
- **Fix:** Verify API routes are accessible (check Network tab)

## 📝 Environment Variables in Netlify

**How to add:**
1. Netlify Dashboard → Your Site
2. Site settings → Environment variables
3. Add variable → `OPENAI_API_KEY` = `sk-...`
4. Save and redeploy

## 🎯 Demo Tips

1. **Before Demo:**
   - Test complete flow end-to-end
   - Have backup local server running
   - Keep API key handy

2. **During Demo:**
   - Show landing page
   - Complete onboarding form
   - Show results page
   - Show counselor page with AI features
   - Generate at least one AI output live

3. **If Something Breaks:**
   - Have local dev server as backup
   - Can quickly redeploy from Netlify dashboard

## 🔗 Useful Links

- Netlify Dashboard: https://app.netlify.com
- Build Logs: Available in Netlify dashboard
- Site Settings: Site settings → Build & deploy

## ⚡ Quick Redeploy

If you need to redeploy:
1. Make changes locally
2. `git add . && git commit -m "Update" && git push`
3. Netlify auto-deploys (or trigger manually)

---

**Ready? Let's deploy! 🚀**

