# 🚀 Deployment Guide

Your wedding photo gallery is ready to go live! Here's how to deploy it.

## Option 1: Deploy to Vercel (Recommended)

### Setup (One-Time)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial wedding gallery commit"
   git remote add origin https://github.com/yourusername/wedding-gallery
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment**
   - Vercel auto-detects Next.js ✓
   - Environment variables auto-configured (from Supabase integration) ✓
   - No manual config needed!

4. **Deploy**
   - Click "Deploy"
   - Wait ~2-3 minutes
   - Your app is live!

### Your Live URL
```
https://your-project-name.vercel.app
```

### Share with Guests
- Send the link via email
- Create a QR code pointing to the link
- Display on a screen at the reception
- Add to wedding website/invitations

## Option 2: Docker Deployment

### Build Docker Image
```bash
# Create Dockerfile
docker build -t wedding-gallery .

# Run locally to test
docker run -p 3000:3000 wedding-gallery
```

### Deploy to Cloud
- AWS ECS, Google Cloud Run, Azure Container Instances
- DigitalOcean App Platform
- Heroku (with buildpack)

## Option 3: Self-Hosted (VPS/Server)

### Requirements
- Node.js 20+
- PostgreSQL connection (Supabase provides)
- 512MB+ RAM
- Domain (optional)

### Setup
```bash
# Clone your repo
git clone your-repo-url
cd wedding-gallery

# Install dependencies
npm install

# Build for production
npm run build

# Start server
npm run start
```

### Use with Process Manager
```bash
# Using PM2
npm install -g pm2
pm2 start npm --name "wedding-gallery" -- start

# Using systemd (Linux)
# Create /etc/systemd/system/wedding-gallery.service
```

## Pre-Deployment Checklist

- [ ] Storage bucket created in Supabase (`photos`)
- [ ] Database tables exist (auto-created, but verify)
- [ ] Couple names and date customized
- [ ] All environment variables set
- [ ] Local testing complete
- [ ] Code pushed to GitHub (if using Vercel)
- [ ] RLS policies are correct

## Environment Variables for Production

Already configured in your Supabase integration:

```env
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-key
```

**No manual env var setup needed for Vercel deployment!**

## Performance Tips

### Image Optimization
The app will benefit from:
- Supabase Storage CDN (automatic)
- Next.js Image optimization (can add later)
- Browser caching (automatic)

### Database
- Supabase provides automatic backups
- RLS policies prevent abuse
- Indexes are created for queries

### Monitoring
Add later:
- Vercel Analytics (free tier)
- Sentry for error tracking
- Datadog or similar

## Scaling Considerations

### For 100+ Guests
- Supabase handles this easily
- No code changes needed
- Auto-scaling is built-in
- CDN caches images globally

### For 500+ Guests
- Consider image compression
- Add pagination to gallery
- Implement caching layer
- Monitor database performance

### For 1000+ Guests
- Implement ISR (Incremental Static Regeneration)
- Add Redis caching layer
- Optimize image sizes aggressively
- Consider CDN for static assets

## Security for Production

✅ Already Implemented:
- RLS for public access
- File type validation
- No authentication (by design)
- HTTPS (Vercel provides)
- DDoS protection (Vercel includes)

### Additional (Optional):
- Rate limiting on uploads (can add)
- Image watermarking (can add)
- Comment moderation (can add)
- Photo deletion (can add)

## Custom Domain

### With Vercel
1. Go to Vercel project settings
2. Domains section
3. Add your custom domain
4. Update DNS at registrar
5. Done! (HTTPS auto-configured)

### Example
```
https://wedding.example.com
https://photos.example.com
https://sarah-and-michael.com
```

## Troubleshooting Deployment

### Photos won't upload after deploy
- ✓ Verify storage bucket exists
- ✓ Check bucket is PUBLIC
- ✓ Verify SUPABASE_SERVICE_ROLE_KEY is set
- ✓ Check server logs for errors

### Database connection fails
- ✓ Verify POSTGRES env vars
- ✓ Check Supabase project is active
- ✓ Test connection in Supabase dashboard

### CORS errors
- ✓ Ensure storage bucket is PUBLIC
- ✓ Check URL format in upload response

### Slow uploads
- ✓ Check guest's internet speed
- ✓ Image sizes can affect upload time
- ✓ Larger files take longer

## Monitoring & Maintenance

### Daily
- Check gallery for inappropriate content
- Monitor upload success rate
- Check for user feedback

### Weekly
- Review analytics (if added)
- Check storage usage
- Monitor database performance

### Monthly
- Backup important data (Supabase does this)
- Update dependencies (if needed)
- Review security logs

## Post-Wedding

### Keep It Live
- Leave the gallery online for guests to browse
- Guests can keep commenting
- Add a "Share your favorites" download later

### Archive
- Backup photos to your own storage
- Export database as CSV
- Download original files from Supabase

### Cleanup (Optional)
- Set expiration dates on photos
- Delete after X days
- Replace with external gallery

## Cost Estimation

### Vercel (Recommended)
- **Free Plan**: ~$0/month (for most galleries)
- **Pro**: $20/month (if you hit limits)
- Usually free for < 100 guests

### Supabase
- **Free Plan**: 500MB storage, plenty for weddings
- **Pro**: $25/month (if you need more)
- Photos storage scales with usage

### Total Estimated Cost
- **$0** - $45/month depending on guest count
- **One-time**: $0 if using free tiers

## Going Live Checklist

### 24 Hours Before
- [ ] Test upload and download
- [ ] Test on mobile device
- [ ] Test comments and reactions
- [ ] Verify storage bucket exists
- [ ] Check couple names are correct

### Day Of
- [ ] Print QR code for reception
- [ ] Test link on multiple devices
- [ ] Have backup link ready
- [ ] Tell guests to use link
- [ ] Monitor first uploads

### After Wedding
- [ ] Thank guests for photos
- [ ] Collect email addresses for link
- [ ] Leave gallery live for browsing
- [ ] Consider longer-term storage

## Rollback Plan

If something goes wrong:

### Vercel
- Go to Deployments tab
- Click on previous working version
- Click "Promote to Production"
- Reverted in < 1 minute

### Self-Hosted
- Rebuild and restart
- Or revert code from git:
  ```bash
  git revert HEAD
  npm run build && npm start
  ```

## Support & Help

If you encounter issues:

1. **Check logs**
   - Vercel: Deployments > Logs
   - Self-hosted: `journalctl -u wedding-gallery -f`

2. **Review documentation**
   - QUICKSTART.md
   - IMPLEMENTATION.md
   - README.md

3. **Check Supabase status**
   - Go to supabase.com/status
   - Verify your project is running

4. **Debug locally**
   - Run `pnpm dev` locally
   - Try to replicate issue
   - Check console for errors

---

## Summary

**Simplest Path:**
1. Create GitHub repo
2. Push code to GitHub
3. Import into Vercel
4. Click Deploy
5. Share link with guests

That's it! Your wedding gallery is live! 🎉

---

### Deployment Resources
- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Supabase: https://supabase.com/docs

### Need Help?
All configuration is documented in the README and BUILD_SUMMARY files!
