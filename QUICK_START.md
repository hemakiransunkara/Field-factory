# Quick Start Guide - Field & Factory Production Deployment

## 🚨 IMMEDIATE ACTIONS REQUIRED

This is a quick reference for preparing the application for production deployment.

---

## Step 1: Security Review (5 minutes)

**⚠️ CRITICAL - DO THIS FIRST**

```bash
# Read the security notice
cat SECURITY_NOTICE.md
```

**Key Issues to Address:**
1. Hardcoded passwords in `index.html` (lines 88-92)
2. Demo login buttons (lines 299-318)
3. Client-side authentication
4. Placeholder environment variables

---

## Step 2: Remove Hardcoded Credentials (10 minutes)

### Edit index.html

**Remove these sections:**

1. **Lines 87-93** - Users array with passwords:
```javascript
// DELETE THIS ENTIRE BLOCK
const users = [
    { id: 1, name: 'Admin User', email: 'admin@fieldandfactory.in', role: 'admin', password: 'admin123', ... },
    // ... rest of users array
];
```

2. **Lines 253-262** - Quick login function:
```javascript
// DELETE THIS ENTIRE FUNCTION
const quickLogin = (userEmail) => {
    // ... function code
};
```

3. **Lines 299-318** - Demo login buttons:
```javascript
// DELETE THIS ENTIRE SECTION
React.createElement('div', { className: "mt-8" },
    React.createElement('p', { className: "text-sm text-gray-600 mb-4" }, "Demo Login (Click to login):"),
    // ... rest of demo buttons
)
```

---

## Step 3: Set Up Firebase (20 minutes)

### 3.1 Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add Project"
3. Name: "field-factory-production"
4. Enable Google Analytics: Yes
5. Complete setup

### 3.2 Enable Services

**Authentication:**
- Go to Authentication > Sign-in method
- Enable "Email/Password"
- Click Save

**Firestore:**
- Go to Firestore Database
- Click "Create database"
- Start in "production mode"
- Choose location: asia-south1 (India)

**Storage:**
- Go to Storage
- Click "Get started"
- Start in production mode

### 3.3 Get Configuration

1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click Web icon (</>) to add web app
4. Register app: "Field Factory ERP"
5. Copy the config object

---

## Step 4: Configure Environment (5 minutes)

```bash
# Copy template
cp .env.example .env.production

# Edit with your Firebase config
nano .env.production
```

**Fill in these values** (from Firebase Console > Project Settings):
```env
REACT_APP_FIREBASE_API_KEY=AIzaSy... (from Firebase config)
REACT_APP_FIREBASE_AUTH_DOMAIN=field-factory-prod.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=field-factory-prod
REACT_APP_FIREBASE_STORAGE_BUCKET=field-factory-prod.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123
REACT_APP_API_URL=https://api.fieldandfactory.in
```

**⚠️ DO NOT commit .env.production to Git!**

---

## Step 5: Create Users (15 minutes)

### 5.1 Create Users in Firebase Console

1. Go to Firebase Console > Authentication > Users
2. Click "Add user" for each role:

**Admin:**
- Email: admin@fieldandfactory.in
- Password: [Create a strong password, minimum 16 characters]

**Farm Manager:**
- Email: ravi@fieldandfactory.in
- Password: [Strong password]

**Delivery Manager:**
- Email: priya@fieldandfactory.in
- Password: [Strong password]

**Production Manager:**
- Email: suresh@fieldandfactory.in
- Password: [Strong password]

**Auditor:**
- Email: kavitha@fieldandfactory.in
- Password: [Strong password]

### 5.2 Set User Roles

Create a file `set-user-roles.js`:

```javascript
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function setRole(email, role) {
  try {
    const user = await admin.auth().getUserByEmail(email);
    await admin.auth().setCustomUserClaims(user.uid, { role: role });
    console.log(`✓ Role '${role}' set for ${email}`);
  } catch (error) {
    console.error(`✗ Error setting role for ${email}:`, error.message);
  }
}

async function setAllRoles() {
  await setRole('admin@fieldandfactory.in', 'admin');
  await setRole('ravi@fieldandfactory.in', 'farmManager');
  await setRole('priya@fieldandfactory.in', 'deliveryManager');
  await setRole('suresh@fieldandfactory.in', 'productionManager');
  await setRole('kavitha@fieldandfactory.in', 'auditor');

  console.log('\n✓ All user roles set successfully!');
  process.exit(0);
}

setAllRoles();
```

**Get Service Account Key:**
1. Firebase Console > Project Settings > Service Accounts
2. Click "Generate new private key"
3. Save as `serviceAccountKey.json`
4. **Add to .gitignore!**

**Run script:**
```bash
npm install firebase-admin
node set-user-roles.js
```

---

## Step 6: Deploy Security Rules (5 minutes)

```bash
# Initialize Firebase (if not already done)
firebase login
firebase init

# Select:
# - Firestore
# - Storage
# - Hosting

# Deploy rules
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

---

## Step 7: Build Application (10 minutes)

```bash
# Install dependencies
npm install

# Create production build
npm run build

# Test build locally
npx serve -s build
# Visit http://localhost:3000
```

---

## Step 8: Deploy (10 minutes)

### Option A: Firebase Hosting (Recommended)

```bash
# Deploy to Firebase Hosting
firebase deploy --only hosting

# Your site will be at:
# https://field-factory-prod.web.app
# https://field-factory-prod.firebaseapp.com
```

### Option B: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option C: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

---

## Step 9: Configure Custom Domain (15 minutes)

### Firebase Hosting

1. Firebase Console > Hosting > Add custom domain
2. Enter: fieldandfactory.in
3. Verify ownership (add TXT record to DNS)
4. Add A records to DNS (provided by Firebase)
5. Wait for SSL certificate provisioning (can take up to 24 hours)

### Vercel/Netlify

Follow their respective domain configuration guides in the dashboard.

---

## Step 10: Post-Deployment Verification (10 minutes)

### Checklist

- [ ] Visit https://fieldandfactory.in (or your deployment URL)
- [ ] Verify HTTPS is enabled (green lock)
- [ ] Test login with each user role
- [ ] Verify dashboard loads
- [ ] Check browser console for errors
- [ ] Test on mobile device
- [ ] Verify Firebase connections work
- [ ] Test creating an order
- [ ] Test inventory management

### Test Login

Try logging in with the users you created:
- admin@fieldandfactory.in
- ravi@fieldandfactory.in
- etc.

**Note:** Use the strong passwords you created in Firebase Console, NOT the demo passwords from the code!

---

## Step 11: Set Up Monitoring (10 minutes)

### Error Tracking (Sentry)

1. Create account at https://sentry.io
2. Create new React project
3. Copy DSN
4. Add to `.env.production`:
   ```env
   REACT_APP_SENTRY_DSN=https://xxx@sentry.io/xxx
   ```
5. Rebuild and redeploy

### Uptime Monitoring (UptimeRobot)

1. Create account at https://uptimerobot.com
2. Add new monitor:
   - Type: HTTPS
   - URL: https://fieldandfactory.in
   - Interval: 5 minutes
3. Add alert contacts

---

## Timeline Summary

| Step | Task | Time |
|------|------|------|
| 1 | Security Review | 5 min |
| 2 | Remove Hardcoded Credentials | 10 min |
| 3 | Set Up Firebase | 20 min |
| 4 | Configure Environment | 5 min |
| 5 | Create Users | 15 min |
| 6 | Deploy Security Rules | 5 min |
| 7 | Build Application | 10 min |
| 8 | Deploy | 10 min |
| 9 | Configure Domain | 15 min |
| 10 | Verify Deployment | 10 min |
| 11 | Set Up Monitoring | 10 min |
| **Total** | | **~2 hours** |

---

## Troubleshooting

### Build Fails

```bash
# Clear everything and start fresh
rm -rf node_modules package-lock.json build
npm install
npm run build
```

### Login Not Working

1. Check Firebase Console > Authentication
2. Verify users exist
3. Check browser console for errors
4. Verify environment variables are set
5. Check Firestore rules are deployed

### Deploy Fails

```bash
# Re-authenticate
firebase logout
firebase login
firebase deploy
```

### Can't Access Application

1. Check DNS propagation: https://dnschecker.org
2. Verify domain configuration in hosting dashboard
3. Clear browser cache
4. Try incognito/private mode
5. Check SSL certificate status

---

## Emergency Rollback

If something goes wrong:

### Firebase Hosting
```bash
# List previous deployments
firebase hosting:channel:list

# Rollback to previous version
firebase hosting:rollback
```

### Vercel
- Go to Vercel Dashboard > Deployments
- Find previous working deployment
- Click "Promote to Production"

### Netlify
- Go to Netlify Dashboard > Deploys
- Find previous deploy
- Click "Publish deploy"

---

## Next Steps After Deployment

1. **Train your team** on the system
2. **Monitor errors** in Sentry dashboard
3. **Check performance** in Firebase Performance
4. **Review analytics** to track usage
5. **Set up backups** (automated Firestore export)
6. **Create support documentation** for users
7. **Plan feature enhancements** based on feedback

---

## Important Files Reference

| File | Purpose |
|------|---------|
| `SECURITY_NOTICE.md` | Critical security issues |
| `DEPLOYMENT_GUIDE.md` | Detailed deployment instructions |
| `PRODUCTION_READINESS_CHECKLIST.md` | Complete pre-deployment checklist |
| `README.md` | Project overview |
| `.env.production` | Production configuration (DO NOT COMMIT) |
| `firebase.json` | Firebase hosting config |
| `firestore.rules` | Database security rules |
| `storage.rules` | Storage security rules |

---

## Support Contacts

**Technical Issues:**
- Firebase: https://firebase.google.com/support
- Vercel: https://vercel.com/support
- Netlify: https://www.netlify.com/support

**Security Issues:**
- Review SECURITY_NOTICE.md
- Contact security team immediately
- Do not commit fixes to public repo

---

**✅ YOU'RE READY TO DEPLOY!**

Follow these steps carefully and you'll have a secure, production-ready application deployed in about 2 hours.

Good luck! 🚀

---

Last Updated: 2025-11-05
