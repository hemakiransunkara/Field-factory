# Field & Factory - Production Deployment Guide

## Overview

This guide provides step-by-step instructions for deploying the Field & Factory ERP system to production.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Build Configuration](#build-configuration)
4. [Deployment Options](#deployment-options)
5. [Post-Deployment Steps](#post-deployment-steps)
6. [Monitoring Setup](#monitoring-setup)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Accounts

- [ ] Firebase account with Blaze (Pay as you go) plan
- [ ] Domain name registered (e.g., fieldandfactory.in)
- [ ] SSL certificate (or use Let's Encrypt)
- [ ] Google Cloud Platform account (for Firebase)
- [ ] Hosting provider account (Vercel/Netlify/Firebase Hosting)
- [ ] Sentry account for error tracking (optional but recommended)
- [ ] Google Analytics account (optional)

### Required Tools

- [ ] Node.js 18.x or higher
- [ ] npm or yarn package manager
- [ ] Git for version control
- [ ] Firebase CLI: `npm install -g firebase-tools`
- [ ] Text editor (VS Code recommended)

---

## Environment Setup

### 1. Firebase Project Setup

1. **Create Firebase Project:**
   ```bash
   # Visit https://console.firebase.google.com/
   # Click "Add Project"
   # Enter project name: "field-factory-production"
   # Enable Google Analytics (recommended)
   # Complete project creation
   ```

2. **Enable Firebase Services:**
   - **Authentication:**
     - Go to Authentication > Sign-in method
     - Enable "Email/Password"
     - Enable "Email link (passwordless sign-in)" (optional)

   - **Firestore Database:**
     - Go to Firestore Database
     - Create database in production mode
     - Choose location (asia-south1 for India)

   - **Storage:**
     - Go to Storage
     - Get started with default rules
     - Update rules for production (see security rules below)

   - **Hosting** (if using Firebase Hosting):
     - Go to Hosting
     - Get started

3. **Get Firebase Configuration:**
   ```bash
   # In Firebase Console:
   # Project Settings > Your apps > Web app
   # Copy the config object
   ```

   Your config will look like:
   ```javascript
   {
     apiKey: "AIzaSy...",
     authDomain: "field-factory-prod.firebaseapp.com",
     projectId: "field-factory-prod",
     storageBucket: "field-factory-prod.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123",
     measurementId: "G-XXXXXXXXXX"
   }
   ```

### 2. Create Users in Firebase Authentication

**IMPORTANT:** Create production users via Firebase Console, NOT in code

1. Go to Firebase Console > Authentication > Users
2. Click "Add User"
3. For each user, add:
   - Email
   - Password (strong password, min 12 characters)
4. After creating user, set custom claims for roles:

```bash
# Install Firebase Admin SDK in a separate admin script
npm install firebase-admin

# Create admin script (admin-setup.js):
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function setUserRole(email, role) {
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { role: role });
  console.log(`Role ${role} set for ${email}`);
}

// Set roles for your users
setUserRole('admin@fieldandfactory.in', 'admin');
setUserRole('ravi@fieldandfactory.in', 'farmManager');
setUserRole('priya@fieldandfactory.in', 'deliveryManager');
setUserRole('suresh@fieldandfactory.in', 'productionManager');
setUserRole('kavitha@fieldandfactory.in', 'auditor');
```

Run once:
```bash
node admin-setup.js
```

### 3. Environment Variables Configuration

1. **Copy example environment file:**
   ```bash
   cp .env.example .env.production
   ```

2. **Fill in production values in .env.production:**
   ```bash
   # DO NOT commit this file to Git!

   NODE_ENV=production

   # Firebase (from Firebase Console)
   REACT_APP_FIREBASE_API_KEY=your_actual_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=field-factory-prod.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=field-factory-prod
   REACT_APP_FIREBASE_STORAGE_BUCKET=field-factory-prod.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
   REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123
   REACT_APP_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

   # API Configuration
   REACT_APP_API_URL=https://api.fieldandfactory.in

   # Security
   REACT_APP_ENABLE_HTTPS_ONLY=true
   REACT_APP_SESSION_TIMEOUT=3600000

   # Features
   REACT_APP_ENABLE_ANALYTICS=true

   # Analytics (optional)
   REACT_APP_GA_TRACKING_ID=UA-XXXXXXXXX-X

   # Error Tracking (optional but recommended)
   REACT_APP_SENTRY_DSN=https://xxx@sentry.io/xxx
   ```

3. **Never commit .env.production to Git** (already in .gitignore)

---

## Build Configuration

### 1. Create package.json

Create `package.json` in your project root:

```json
{
  "name": "field-factory-erp",
  "version": "1.0.0",
  "private": true,
  "description": "Field & Factory Hydroponic Farm ERP System",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "deploy:firebase": "npm run build && firebase deploy",
    "deploy:vercel": "vercel --prod"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "firebase": "^10.7.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "react-scripts": "^5.0.1",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.0.0"
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Production Build

```bash
# Create optimized production build
npm run build

# Output will be in /build directory
```

---

## Deployment Options

### Option 1: Firebase Hosting (Recommended for this project)

1. **Initialize Firebase:**
   ```bash
   firebase login
   firebase init hosting
   ```

2. **Configure firebase.json:**
   ```json
   {
     "hosting": {
       "public": "build",
       "ignore": [
         "firebase.json",
         "**/.*",
         "**/node_modules/**"
       ],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ],
       "headers": [
         {
           "source": "**",
           "headers": [
             {
               "key": "X-Content-Type-Options",
               "value": "nosniff"
             },
             {
               "key": "X-Frame-Options",
               "value": "DENY"
             },
             {
               "key": "X-XSS-Protection",
               "value": "1; mode=block"
             },
             {
               "key": "Strict-Transport-Security",
               "value": "max-age=31536000; includeSubDomains"
             },
             {
               "key": "Content-Security-Policy",
               "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
             }
           ]
         }
       ]
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

4. **Custom Domain Setup:**
   ```bash
   # In Firebase Console > Hosting > Add custom domain
   # Add: www.fieldandfactory.in and fieldandfactory.in
   # Follow DNS configuration instructions
   ```

### Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login and Deploy:**
   ```bash
   vercel login
   vercel --prod
   ```

3. **Add Environment Variables:**
   - Go to Vercel Dashboard > Your Project > Settings > Environment Variables
   - Add all variables from .env.production

4. **Configure Custom Domain:**
   - Go to Settings > Domains
   - Add your domain and configure DNS

### Option 3: Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy:**
   ```bash
   npm run build
   netlify deploy --prod --dir=build
   ```

3. **Configure Environment Variables:**
   - Netlify Dashboard > Site Settings > Build & Deploy > Environment
   - Add all variables

### Option 4: Traditional Web Hosting (Apache/Nginx)

1. **Build:**
   ```bash
   npm run build
   ```

2. **Upload:**
   - Upload contents of `/build` directory to web server
   - Configure web server (see configurations below)

3. **Nginx Configuration:**
   ```nginx
   server {
       listen 443 ssl http2;
       server_name fieldandfactory.in www.fieldandfactory.in;

       ssl_certificate /path/to/cert.pem;
       ssl_certificate_key /path/to/key.pem;

       root /var/www/field-factory/build;
       index index.html;

       # Security headers
       add_header X-Frame-Options "DENY";
       add_header X-Content-Type-Options "nosniff";
       add_header X-XSS-Protection "1; mode=block";
       add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static assets
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }

   # Redirect HTTP to HTTPS
   server {
       listen 80;
       server_name fieldandfactory.in www.fieldandfactory.in;
       return 301 https://fieldandfactory.in$request_uri;
   }
   ```

4. **Apache Configuration (.htaccess):**
   ```apache
   <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /

       # HTTPS redirect
       RewriteCond %{HTTPS} off
       RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]

       # SPA routing
       RewriteRule ^index\.html$ - [L]
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /index.html [L]
   </IfModule>

   # Security headers
   <IfModule mod_headers.c>
       Header set X-Frame-Options "DENY"
       Header set X-Content-Type-Options "nosniff"
       Header set X-XSS-Protection "1; mode=block"
       Header set Strict-Transport-Security "max-age=31536000; includeSubDomains"
   </IfModule>
   ```

---

## Post-Deployment Steps

### 1. Verify Deployment

- [ ] Visit https://fieldandfactory.in
- [ ] Check HTTPS is working (green lock icon)
- [ ] Test login functionality
- [ ] Verify all pages load correctly
- [ ] Test on multiple devices/browsers
- [ ] Check mobile responsiveness
- [ ] Verify Firebase connections work

### 2. Configure Firestore Security Rules

In Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check auth
    function isAuthenticated() {
      return request.auth != null;
    }

    // Helper function to get user role
    function getUserRole() {
      return request.auth.token.role;
    }

    // Helper function to check admin
    function isAdmin() {
      return isAuthenticated() && getUserRole() == 'admin';
    }

    // Helper function to check farm manager or admin
    function isFarmManagerOrAdmin() {
      return isAuthenticated() && getUserRole() in ['admin', 'farmManager'];
    }

    // Users collection
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow write: if isAdmin() || request.auth.uid == userId;
    }

    // Orders collection
    match /orders/{orderId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update, delete: if isFarmManagerOrAdmin();
    }

    // Customers collection
    match /customers/{customerId} {
      allow read: if isAuthenticated();
      allow write: if isFarmManagerOrAdmin();
    }

    // Inventory collection
    match /inventory/{inventoryId} {
      allow read: if isAuthenticated();
      allow write: if isFarmManagerOrAdmin();
    }

    // Invoices collection
    match /invoices/{invoiceId} {
      allow read: if isAuthenticated();
      allow write: if isFarmManagerOrAdmin();
    }

    // Default deny all
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 3. Configure Storage Security Rules

In Firebase Console > Storage > Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /orders/{orderId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null &&
                     request.auth.token.role in ['admin', 'farmManager'];
    }

    match /products/{productId}/{allPaths=**} {
      allow read: if true;  // Public product images
      allow write: if request.auth != null &&
                     request.auth.token.role in ['admin', 'farmManager'];
    }

    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

### 4. Set Up DNS

Configure DNS records at your domain registrar:

```
Type    Name    Value                           TTL
A       @       <your-server-ip>                3600
A       www     <your-server-ip>                3600
CNAME   www     fieldandfactory.in              3600

# If using Firebase Hosting, use their instructions
# If using Vercel/Netlify, use their DNS settings
```

### 5. SSL Certificate

If not using Firebase/Vercel/Netlify (which provide SSL automatically):

```bash
# Using Let's Encrypt (free)
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d fieldandfactory.in -d www.fieldandfactory.in
```

---

## Monitoring Setup

### 1. Google Analytics (Optional)

1. Create Google Analytics property
2. Get tracking ID
3. Add to .env.production: `REACT_APP_GA_TRACKING_ID=UA-XXXXXXXXX-X`
4. Rebuild and redeploy

### 2. Sentry Error Tracking (Recommended)

1. **Create Sentry Account:** https://sentry.io
2. **Create Project:** Select React
3. **Get DSN:** Copy the DSN from project settings
4. **Add to environment:**
   ```bash
   REACT_APP_SENTRY_DSN=https://xxx@sentry.io/xxx
   ```
5. **Initialize in app:**
   ```javascript
   import * as Sentry from "@sentry/react";

   if (process.env.REACT_APP_SENTRY_DSN) {
     Sentry.init({
       dsn: process.env.REACT_APP_SENTRY_DSN,
       environment: process.env.NODE_ENV,
     });
   }
   ```

### 3. Firebase Performance Monitoring

```bash
# Enable in Firebase Console > Performance Monitoring
# Automatically tracks page loads and network requests
```

### 4. Uptime Monitoring

Use services like:
- UptimeRobot (free)
- Pingdom
- StatusCake

Configure to check https://fieldandfactory.in every 5 minutes

---

## Backup Strategy

### 1. Firebase Firestore Backups

```bash
# Set up automated backups via Firebase Console
# Firestore > Import/Export > Set up automated export
# Schedule: Daily at 2:00 AM
# Destination: Google Cloud Storage bucket
```

### 2. Code Backups

```bash
# Ensure code is in Git repository
# Push to GitHub/GitLab/Bitbucket regularly
git push origin main
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules build
npm install
npm run build
```

### Firebase Connection Issues

- Check Firebase config in .env.production
- Verify Firebase project is active
- Check browser console for errors
- Verify Firestore rules allow access

### Authentication Not Working

- Verify Firebase Authentication is enabled
- Check users are created in Firebase Console
- Verify custom claims are set correctly
- Check browser console for auth errors

### Page Not Found on Refresh

- Configure server for SPA routing (see nginx/apache configs above)
- Or use hash routing instead of browser routing

### CORS Errors

- If using custom API, configure CORS headers
- Allow your domain in API CORS settings

---

## Rollback Procedure

If deployment has issues:

### Firebase Hosting
```bash
firebase hosting:clone source-site-id:production destination-site-id:previous-version
```

### Vercel
- Go to Deployments in dashboard
- Find previous working deployment
- Click "..." > "Promote to Production"

### Netlify
- Go to Deploys
- Find previous deploy
- Click "Publish deploy"

---

## Production Checklist

Before going live:

- [ ] All environment variables configured
- [ ] Firebase project set up and configured
- [ ] Users created in Firebase Auth with roles
- [ ] Firestore security rules deployed
- [ ] Storage security rules deployed
- [ ] Production build tested locally
- [ ] HTTPS enabled and working
- [ ] Custom domain configured
- [ ] DNS configured correctly
- [ ] SSL certificate valid
- [ ] Security headers configured
- [ ] Error tracking set up (Sentry)
- [ ] Analytics configured (optional)
- [ ] Uptime monitoring configured
- [ ] Backup strategy implemented
- [ ] Team trained on system
- [ ] Documentation complete
- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Support email configured
- [ ] Emergency contacts documented

---

## Support

For deployment issues, contact:
- Technical Lead: [email]
- DevOps Team: [email]
- Firebase Support: https://firebase.google.com/support

---

Last Updated: 2025-11-05
