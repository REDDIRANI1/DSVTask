# Deployment Guide

This guide will help you deploy the User Management CRUD application to various platforms.

## 📦 Pre-Deployment Checklist

- [ ] All features tested and working locally
- [ ] Production API endpoint configured
- [ ] Environment variables set up
- [ ] Build process tested (`npm run build`)
- [ ] No console errors or warnings
- [ ] README updated with deployment URL

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the recommended platform for deploying Vite applications.

#### Method A: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? Yes
   - Which scope? (Select your account)
   - Link to existing project? No
   - What's your project's name? user-crud-app
   - In which directory is your code located? ./
   - Want to override settings? No

5. **Set Environment Variables:**
   ```bash
   vercel env add VITE_API_URL production
   ```
   Then enter your production API URL

6. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

#### Method B: Using Vercel Dashboard

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Add Environment Variable:
     - Name: `VITE_API_URL`
     - Value: Your production API URL
   - Click "Deploy"

3. **Your app will be live at:**
   ```
   https://your-project-name.vercel.app
   ```

---

### Option 2: Netlify

#### Method A: Using Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Initialize:**
   ```bash
   netlify init
   ```

4. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

5. **Set Environment Variables:**
   - Go to Netlify dashboard
   - Site settings → Environment variables
   - Add `VITE_API_URL` with your production API URL

#### Method B: Using Netlify Dashboard

1. **Push to GitHub** (same as Vercel Method B step 1)

2. **Import to Netlify:**
   - Go to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository
   - Configure:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Add Environment Variable:
     - Key: `VITE_API_URL`
     - Value: Your production API URL
   - Click "Deploy site"

3. **Your app will be live at:**
   ```
   https://your-site-name.netlify.app
   ```

---

### Option 3: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install -D gh-pages
   ```

2. **Update vite.config.js:**
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/DSVTask/', // Replace with your repo name
   })
   ```

3. **Add deploy script to package.json:**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository settings
   - Pages section
   - Source: gh-pages branch
   - Click Save

6. **Your app will be live at:**
   ```
   https://your-username.github.io/DSVTask/
   ```

**Note:** GitHub Pages doesn't support environment variables easily. You may need to hardcode the API URL or use a different approach.

---

### Option 4: Railway

1. **Create account at https://railway.app**

2. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

3. **Login:**
   ```bash
   railway login
   ```

4. **Initialize project:**
   ```bash
   railway init
   ```

5. **Add environment variable:**
   ```bash
   railway variables set VITE_API_URL=your-api-url
   ```

6. **Deploy:**
   ```bash
   railway up
   ```

---

## 🔧 Post-Deployment Steps

### 1. Verify Deployment

- [ ] Visit your deployed URL
- [ ] Test all CRUD operations
- [ ] Check browser console for errors
- [ ] Test on mobile devices
- [ ] Verify API connection works

### 2. Update README

Update your README.md with:
```markdown
**Live Demo:** https://your-deployed-url.com
**Repository:** https://github.com/your-username/DSVTask
```

### 3. Configure Custom Domain (Optional)

#### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

#### Netlify:
1. Go to Site Settings → Domain management
2. Add custom domain
3. Configure DNS records

### 4. Set up Continuous Deployment

Both Vercel and Netlify automatically redeploy when you push to your main branch.

To deploy updates:
```bash
git add .
git commit -m "Your update message"
git push origin main
```

---

## 🌐 API Deployment

If you need to deploy your API as well:

### Option 1: Railway (Recommended for APIs)

1. Create a new project on Railway
2. Deploy from GitHub
3. Add environment variables
4. Get your API URL
5. Update `VITE_API_URL` in your frontend deployment

### Option 2: Heroku

1. Create Heroku account
2. Install Heroku CLI
3. Deploy your API
4. Get API URL
5. Update frontend environment variable

### Option 3: Render

1. Create account at https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Deploy
5. Get API URL

---

## 🔒 Security Considerations

1. **Environment Variables:**
   - Never commit `.env` files
   - Use platform-specific environment variable management
   - Rotate API keys regularly

2. **CORS Configuration:**
   - Configure your API to allow requests from your frontend domain
   - Don't use `*` in production

3. **API Authentication:**
   - Implement proper authentication if handling sensitive data
   - Use HTTPS for all API calls

---

## 📊 Monitoring

### Vercel Analytics
- Enable in Project Settings → Analytics
- Track page views and performance

### Netlify Analytics
- Enable in Site Settings → Analytics
- Monitor traffic and performance

---

## 🐛 Troubleshooting

### Build Fails
- Check build logs
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility

### API Connection Issues
- Verify `VITE_API_URL` is set correctly
- Check CORS configuration
- Ensure API is deployed and accessible

### Blank Page After Deployment
- Check browser console for errors
- Verify build output in `dist` folder
- Check base URL in `vite.config.js`

### Environment Variables Not Working
- Ensure variables start with `VITE_`
- Rebuild after adding variables
- Check platform-specific variable syntax

---

## ✅ Deployment Success Checklist

- [ ] Application builds successfully
- [ ] Deployed to chosen platform
- [ ] Custom domain configured (if applicable)
- [ ] Environment variables set
- [ ] API connection working
- [ ] All CRUD operations functional
- [ ] Tested on multiple devices
- [ ] README updated with live URL
- [ ] Repository link shared
- [ ] Email sent to dsvreact@gmail.com

---

## 📧 Submission

Once deployed, send an email to **dsvreact@gmail.com** with:

**Subject:** DSV React Developer Assessment - [Your Name]

**Body:**
```
Hi,

I have completed the User Management CRUD application.

Live Application: [Your Deployment URL]
GitHub Repository: [Your GitHub URL]

Key Features Implemented:
✅ Full CRUD operations
✅ Form validation
✅ Schema-driven architecture
✅ Responsive design
✅ Error handling
✅ Loading states

Thank you for the opportunity!

Best regards,
[Your Name]
```

---

**Good luck with your deployment! 🚀**
