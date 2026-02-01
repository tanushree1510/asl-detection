# Deployment Guide

## Pre-Deployment Checklist

- [x] Build passes successfully (`npm run build`)
- [x] Environment variables configured
- [x] Database schema documented
- [x] All features tested locally
- [x] Documentation complete

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel provides the easiest deployment experience for Vite apps.

#### Steps:
1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

#### Build Settings:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Option 2: Netlify

#### Steps:
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select repository
5. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Add environment variables in Site settings → Environment variables
7. Click "Deploy site"

### Option 3: GitHub Pages

#### Steps:
1. Install gh-pages package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/asl-detection"
}
```

3. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/asl-detection/',
  plugins: [react()],
});
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: AWS S3 + CloudFront

#### Steps:
1. Create S3 bucket
2. Enable static website hosting
3. Build project: `npm run build`
4. Upload `dist/` contents to S3:
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```
5. Create CloudFront distribution
6. Set environment variables in build pipeline

### Option 5: Docker

#### Dockerfile:
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Build and Run:
```bash
docker build -t asl-detection .
docker run -p 8080:80 asl-detection
```

## Environment Variables

All hosting platforms need these environment variables:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Security Notes:
- These variables are public (client-side)
- Use Row Level Security (RLS) in Supabase for data protection
- Never expose service role keys in frontend code

## Post-Deployment Steps

### 1. Verify Deployment
- [ ] Site loads successfully
- [ ] Camera access works (HTTPS required)
- [ ] Image upload works
- [ ] Predictions display correctly
- [ ] Statistics update properly
- [ ] ASL reference opens
- [ ] Mobile responsive design works

### 2. Test Critical Features
```bash
# Test checklist
- Upload an image
- Use camera (grant permissions)
- View prediction results
- Check statistics dashboard
- Open ASL reference
- Test on mobile device
- Verify session persistence
```

### 3. Monitor Performance
- Check Lighthouse scores
- Monitor bundle size
- Test loading speed
- Verify HTTPS certificate

### 4. Database Verification
Run in Supabase SQL Editor:
```sql
-- Verify tables exist
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';

-- Check RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';

-- Test policies work
SELECT * FROM predictions LIMIT 1;
SELECT * FROM user_sessions LIMIT 1;
```

## SSL/HTTPS Configuration

### Why HTTPS is Required:
- Camera access (getUserMedia) requires HTTPS
- Service Workers require HTTPS
- Improved security and SEO

### Obtaining SSL Certificate:
- **Vercel/Netlify**: Automatic Let's Encrypt certificates
- **Cloudflare**: Free SSL with their CDN
- **Let's Encrypt**: Free certificates for self-hosted
- **AWS Certificate Manager**: Free certificates for AWS resources

## Performance Optimization

### Before Deployment:
1. **Optimize Images**: Compress assets in `public/`
2. **Code Splitting**: Already configured with Vite
3. **Lazy Loading**: Consider for heavy components
4. **Bundle Analysis**:
```bash
npm run build -- --mode analyze
```

### CDN Configuration:
- Serve static assets from CDN
- Enable gzip/brotli compression
- Set proper cache headers
- Use HTTP/2 or HTTP/3

## Monitoring and Analytics

### Recommended Tools:
- **Google Analytics**: User tracking
- **Sentry**: Error monitoring
- **Vercel Analytics**: Performance monitoring
- **Supabase Logs**: Database monitoring

### Add Error Tracking:
```bash
npm install @sentry/react
```

Update `main.tsx`:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
});
```

## Continuous Deployment

### GitHub Actions Example:
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm run deploy
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

## Rollback Procedure

### Vercel:
1. Go to Deployments tab
2. Select previous deployment
3. Click "Promote to Production"

### Netlify:
1. Go to Deploys tab
2. Find previous deploy
3. Click "Publish deploy"

### Manual:
```bash
git revert HEAD
git push origin main
```

## Domain Configuration

### Custom Domain:
1. Purchase domain from registrar
2. Add to hosting platform
3. Configure DNS records:
   - **A Record**: Points to hosting IP
   - **CNAME**: Points to hosting domain
   - **TXT**: For verification

### Example DNS (Vercel):
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     cname.vercel-dns.com
```

## Troubleshooting Deployment

### Build Fails:
- Check Node.js version (18+)
- Verify all dependencies installed
- Run `npm run typecheck`
- Clear cache: `rm -rf node_modules dist`

### Runtime Errors:
- Check browser console
- Verify environment variables
- Test database connection
- Check CORS settings

### Camera Not Working:
- Ensure HTTPS is enabled
- Check browser permissions
- Verify getUserMedia support

### Database Connection Issues:
- Verify Supabase URL and key
- Check RLS policies
- Test with Supabase dashboard
- Check network connectivity

## Cost Estimation

### Free Tier Options:
- **Vercel**: Free for personal projects
- **Netlify**: 100GB bandwidth/month free
- **GitHub Pages**: Free for public repos
- **Supabase**: Free tier includes 500MB database

### Paid Hosting (Estimated):
- **Vercel Pro**: $20/month
- **Netlify Pro**: $19/month
- **AWS**: $5-50/month depending on traffic
- **Supabase Pro**: $25/month

## Support

For deployment issues:
1. Check hosting platform documentation
2. Review error logs
3. Test locally first
4. Check environment variables
5. Verify database setup

## Next Steps After Deployment

1. Share your live URL
2. Collect user feedback
3. Monitor error rates
4. Optimize performance
5. Plan feature updates
6. Set up automated backups
7. Configure monitoring alerts
