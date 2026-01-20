# Deployment Guide

## Deployment Options

### Option 1: Firebase Hosting (Recommended)

#### Prerequisites
- Google account
- Firebase CLI installed: `npm install -g firebase-tools`

#### Steps

1. **Build the project**
```bash
npm run build
```

2. **Login to Firebase**
```bash
firebase login
```

3. **Initialize Firebase Hosting**
```bash
firebase init hosting
# Select your project
# Use 'dist' as public directory
# Configure as single-page app: Yes
```

4. **Deploy**
```bash
firebase deploy
```

Your app will be live at: `https://your-project-id.firebaseapp.com`

### Option 2: Vercel

#### Steps

1. **Create Vercel account** at https://vercel.com

2. **Connect your repository**
- Link your GitHub/GitLab/Bitbucket account
- Select the AI Mental Health Web Platform repository

3. **Set environment variables**
- Add all `VITE_FIREBASE_*` variables in Vercel settings

4. **Deploy**
- Vercel automatically deploys on push

Your app will be live at: `https://your-app.vercel.app`

### Option 3: Netlify

#### Steps

1. **Create Netlify account** at https://netlify.com

2. **Connect repository or drag-and-drop**

3. **Configure build settings**
- Build command: `npm run build`
- Publish directory: `dist`

4. **Set environment variables**
- Add all `VITE_FIREBASE_*` variables

5. **Deploy**

Your app will be live at: `https://your-app.netlify.app`

### Option 4: Docker + Cloud Run (Google Cloud)

#### Create Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
ENV PORT=8080
EXPOSE 8080
CMD ["serve", "-s", "dist", "-l", "8080"]
```

#### Build and push
```bash
docker build -t mindcare .
docker run -p 8080:8080 mindcare
```

## Environment Configuration

### Production Environment Variables

Create `.env.production` with:
```env
VITE_FIREBASE_API_KEY=your_production_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_production_auth_domain
VITE_FIREBASE_PROJECT_ID=your_production_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_production_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_production_messaging_sender_id
VITE_FIREBASE_APP_ID=your_production_app_id
```

### Staging Environment

Create separate Firebase project for staging:
- Different credentials
- Separate database
- Test data isolation
- Staging URL

## Pre-Deployment Checklist

### Code Quality
- [ ] Run ESLint: `npm run lint`
- [ ] All tests passing
- [ ] No console errors/warnings
- [ ] Code review completed

### Security
- [ ] No API keys in code
- [ ] Environment variables configured
- [ ] CORS properly configured
- [ ] Security headers set
- [ ] HTTPS enforced

### Performance
- [ ] Build size checked
- [ ] Assets optimized
- [ ] Images compressed
- [ ] Caching configured
- [ ] CDN enabled

### Firebase Setup
- [ ] Security rules configured
- [ ] Authentication methods enabled
- [ ] Database structure ready
- [ ] Backups configured
- [ ] Monitoring enabled

### Functionality
- [ ] All pages load correctly
- [ ] Authentication works
- [ ] Chat functionality working
- [ ] Mood tracking works
- [ ] Dashboard displays data
- [ ] Responsive design tested

### Data & Privacy
- [ ] Privacy policy page ready
- [ ] Terms of service ready
- [ ] GDPR compliance checked
- [ ] Data retention policy set
- [ ] User data export tested

## Post-Deployment

### Monitoring

1. **Firebase Console**
   - Monitor real-time usage
   - Check error rates
   - Review performance metrics

2. **Google Analytics** (optional)
```javascript
import { initializeAnalytics } from 'firebase/analytics';
const analytics = initializeAnalytics(app);
```

3. **Error Tracking**
   - Use Firebase Crash Reporting
   - Set up alerts for errors
   - Monitor user sessions

### Maintenance

```bash
# Update dependencies
npm update

# Security audit
npm audit
npm audit fix

# Performance optimization
npm run build
# Check bundle size
```

## Domain Setup

### Custom Domain (Firebase Hosting)

1. **In Firebase Console**
   - Go to Hosting
   - Click "Connect domain"
   - Add your domain

2. **Update DNS**
   - Add Firebase-provided DNS records
   - Wait for propagation (can take 24 hours)

3. **SSL Certificate**
   - Automatically provisioned by Firebase
   - Renews automatically

### Custom Domain (Other Platforms)

Refer to your hosting provider's documentation for:
- DNS configuration
- SSL certificate setup
- Domain verification

## Scaling Considerations

### Firestore Scaling
- Read/write limits: 50,000 reads/writes per second
- Document size: 1 MB maximum
- Backup: Enable automated backups
- Monitoring: Set up alerts

### Authentication Scaling
- Firebase handles scaling automatically
- Monitor costs as user base grows
- Consider authentication limits

### Storage Scaling
- Enable CDN for static assets
- Monitor storage usage
- Archive old data as needed

## Cost Optimization

### Firebase Pricing
- **Always Free Tier:**
  - 25k reads/day
  - 10k writes/day
  - 10k deletes/day
  - 1 GB storage

- **Pay-as-you-go:** Minimal cost until scale

### Optimization Tips
1. Batch database operations
2. Use indexes for queries
3. Implement data retention policies
4. Archive old data
5. Monitor usage regularly

## Rollback Procedure

### Firebase Hosting
```bash
# View deployment history
firebase hosting:channel:list

# Rollback to previous version
firebase hosting:sites:list
firebase deploy --only hosting
```

### Vercel
- Automatic rollback from dashboard
- Previous deployments available
- Easy version switching

### Git-based deployments
```bash
git revert <commit-hash>
git push
# Automatic redeploy
```

## Disaster Recovery

### Backup Strategy
1. **Firestore Exports**
   - Export collections to Cloud Storage
   - Schedule periodic exports
   - Test restore procedures

2. **Database Replication**
   - Set up backups in another region
   - Test failover process

3. **Documentation**
   - Keep runbooks updated
   - Document recovery procedures
   - Test recovery regularly

## Monitoring Alerts

### Set up alerts for:
- High error rates (>1%)
- Slow page loads (>3s)
- Authentication failures
- Firestore quota exceeded
- Storage quota exceeded

### Firebase Console Alerts
1. Click "Alerts" in Firebase Console
2. Create alert policies
3. Configure notification channels

## CDN Configuration

### Enable CDN caching
- Static assets: Cache for 1 year
- HTML: Cache for 1 hour
- API responses: No caching

```javascript
// Cache headers for Vercel
// vercel.json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## SSL/TLS Configuration

Most hosting platforms provide automatic HTTPS:
- Firebase Hosting: Automatic
- Vercel: Automatic
- Netlify: Automatic
- Custom: Use Let's Encrypt

Enforce HTTPS in your app:
```javascript
// Redirect HTTP to HTTPS
if (window.location.protocol !== 'https:' && process.env.NODE_ENV === 'production') {
  window.location.protocol = 'https:';
}
```

## Performance Monitoring

### Web Vitals
```bash
npm install web-vitals
```

### Monitor with Firebase
1. Enable Google Analytics
2. Monitor Core Web Vitals
3. Review performance reports

---

**Deployment successful! 🎉**

Your AI Mental Health Platform is now live!

Remember to monitor performance, user feedback, and keep the application updated and secure.
