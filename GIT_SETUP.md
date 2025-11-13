# 🚀 Git Setup & Push Guide

## Step-by-Step Instructions

### Step 1: Initialize Git Repository
```bash
cd "/Users/saurabhkumar/Documents/grocery app/leap-project"
git init
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Make Your First Commit
```bash
git commit -m "Initial commit - Ready for Netlify deployment"
```

### Step 4: Create a GitHub Repository

**Option A: Via GitHub Website (Easiest)**
1. Go to https://github.com
2. Click the "+" icon → "New repository"
3. Name it: `leap-project` (or any name you like)
4. **Don't** initialize with README (we already have files)
5. Click "Create repository"

**Option B: Via GitHub CLI**
```bash
gh repo create leap-project --public
```

### Step 5: Connect to Remote Repository

After creating the repo on GitHub, you'll see instructions. Use these commands:

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/leap-project.git
git branch -M main
git push -u origin main
```

**OR if using SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/leap-project.git
git branch -M main
git push -u origin main
```

### Step 6: Push Your Code
```bash
git push -u origin main
```

## Complete Command Sequence

Copy and paste these commands one by one:

```bash
# Navigate to project
cd "/Users/saurabhkumar/Documents/grocery app/leap-project"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ready for Netlify deployment"

# Add remote (REPLACE YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/leap-project.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## If You Get Authentication Errors

**For HTTPS:**
- GitHub now requires a Personal Access Token instead of password
- Create one at: https://github.com/settings/tokens
- Use token as password when prompted

**For SSH:**
- Generate SSH key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
- Add to GitHub: Settings → SSH and GPG keys → New SSH key

## Quick Reference

**Check status:**
```bash
git status
```

**See what will be committed:**
```bash
git status
```

**Make changes and push again:**
```bash
git add .
git commit -m "Your commit message"
git push
```

## Troubleshooting

**"Repository not found" error:**
- Check repository name is correct
- Verify you have access to the repository
- Make sure remote URL is correct

**"Authentication failed" error:**
- Use Personal Access Token instead of password
- Or set up SSH keys

**"Nothing to commit" message:**
- All files are already committed
- Make a small change or use `git commit --allow-empty -m "message"`

---

**Need help?** Check GitHub's documentation: https://docs.github.com/en/get-started

