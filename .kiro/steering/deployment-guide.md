---
inclusion: manual
---

# Deployment Guide for PDF Page Extractor

## Pre-Deployment Checklist

- [ ] All files are committed to version control
- [ ] Test with various PDF sizes and page ranges
- [ ] Verify mobile responsiveness
- [ ] Check accessibility with keyboard navigation
- [ ] Ensure all error messages are user-friendly
- [ ] Verify privacy: no external API calls
- [ ] Test in multiple browsers (Chrome, Firefox, Safari, Edge)

## Recommended Deployment Platforms

### Option 1: Netlify (Recommended)
**Why**: Instant deployment, free SSL, great for static sites

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

Or use Netlify Drop: https://app.netlify.com/drop

### Option 2: Vercel
**Why**: Fast CDN, automatic HTTPS, zero config

```bash
npx vercel --prod
```

### Option 3: GitHub Pages
**Why**: Free, integrated with GitHub, reliable

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/pdf-extractor.git
git push -u origin main
```

Then enable Pages in repo settings.

### Option 4: Cloudflare Pages
**Why**: Global CDN, excellent performance, free

- Connect GitHub repo at https://pages.cloudflare.com
- Auto-deploys on push

## Post-Deployment Verification

1. Test PDF upload functionality
2. Verify page extraction works correctly
3. Test on mobile device
4. Check console for errors
5. Verify download functionality
6. Test with large PDFs (close to 30MB)

## Custom Domain Setup

All platforms above support custom domains:
- Add CNAME record pointing to platform
- Configure in platform dashboard
- SSL certificates are automatic

## Performance Monitoring

Since this is client-side only:
- No server monitoring needed
- Use browser DevTools for performance testing
- Monitor Core Web Vitals if adding analytics

## Security Notes

- No backend = no server vulnerabilities
- All processing is client-side
- No user data stored or transmitted
- No authentication needed
- HTTPS provided automatically by all platforms
