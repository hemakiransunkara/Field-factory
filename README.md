# Field & Factory - Hydroponic Farm ERP System

![Status](https://img.shields.io/badge/status-pre--production-orange)
![Security](https://img.shields.io/badge/security-review_required-red)

## 🌱 Overview

Field & Factory is a comprehensive ERP and eCommerce system designed for hydroponic lettuce farming operations. The system manages the complete lifecycle from production planning to customer delivery, including:

- **ERP Admin System** - Complete farm management dashboard
- **Inventory Management** - Track harvest, storage, and stock levels
- **Order Management** - B2B and B2C order processing
- **WhatsApp Integration** - Direct ordering via WhatsApp
- **Delivery Management** - Route optimization and tracking
- **Invoice & Payment** - Automated invoicing and payment tracking
- **Multi-Role Access** - Admin, Farm Manager, Delivery Manager, Production Manager, Auditor

## 📦 Products

The system manages four categories of hydroponic produce:

### 🍃 Leafy Lettuce - ₹220/kg
- Green, Red, Butterhead, Iceberg, Romaine

### 🥬 Leafy Greens
- Bokchoy (₹220/kg)
- Curly Kale (₹600/kg)
- Spinach (₹150/kg)
- Arugula (₹600/kg)

### 🌿 Aromatic Herbs - ₹600/kg
- Italian Basil, Parsley

### 🥒 Crunchy Additions
- Celery (₹600/kg)
- English Cucumber (₹80/kg)

## 🎯 Key Features

### For Administrators
- Real-time dashboard with key metrics
- User management with role-based access
- Complete system oversight
- Reports and analytics

### For Farm Managers
- Production planning and scheduling
- Harvest management
- Quality control
- Inventory tracking

### For Delivery Managers
- Route planning and optimization
- Vehicle management
- Live delivery tracking
- Delivery challan generation

### For Production Managers
- Production scheduling
- Resource planning
- Workflow optimization

### For Auditors
- Quality audits
- Compliance tracking
- Audit reports

## 🏗️ Current Architecture

### Frontend
- **Framework**: React 18 (loaded via CDN - needs production build)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks

### Backend (Planned)
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Hosting**: Firebase Hosting / Vercel / Netlify

### Files Structure
```
Field-factory/
├── index.html                          # Main ERP admin application
├── FFdeploy.html                       # Deployment version
├── lettuce_farm_app.tsx               # Farm management component
├── erp_ecommerce_spec.json            # System specification
├── env                                 # Environment template
├── firebase.env                        # Firebase template
├── .env.example                        # Example environment config
├── .env.production                     # Production config (DO NOT COMMIT)
├── .gitignore                          # Git ignore file
├── SECURITY_NOTICE.md                  # CRITICAL - Read first!
├── DEPLOYMENT_GUIDE.md                 # Complete deployment instructions
├── PRODUCTION_READINESS_CHECKLIST.md   # Pre-deployment checklist
└── README.md                           # This file
```

## ⚠️ CRITICAL SECURITY WARNINGS

### 🔴 BEFORE PROCEEDING TO PRODUCTION - READ THIS!

**This application is NOT production-ready in its current state.** Critical security issues must be fixed first.

### Critical Issues:

1. **Hardcoded Credentials** (CRITICAL)
   - Lines 88-92 in `index.html` contain plaintext passwords
   - All user credentials are visible in source code
   - **Action Required**: Remove immediately and implement proper authentication

2. **Client-Side Authentication** (CRITICAL)
   - Authentication logic is entirely client-side
   - Can be bypassed by modifying JavaScript
   - **Action Required**: Implement Firebase Authentication or backend auth

3. **Placeholder Configuration** (HIGH)
   - Environment variables have placeholder values
   - Firebase not configured
   - **Action Required**: Set up actual Firebase project and configure

4. **CDN Dependencies** (MEDIUM)
   - Using unpkg and other CDNs for libraries
   - Not suitable for production
   - **Action Required**: Create production build with npm

**👉 READ FULL DETAILS: [SECURITY_NOTICE.md](./SECURITY_NOTICE.md)**

## 🚀 Quick Start Guide

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Firebase account (Blaze plan for production)
- Domain name (for production)

### Step 1: Security Review

```bash
# Read the security notice FIRST
cat SECURITY_NOTICE.md
```

### Step 2: Environment Setup

```bash
# Copy environment template
cp .env.example .env.production

# Edit with your actual values (NEVER commit this file)
nano .env.production
```

### Step 3: Firebase Setup

1. Create Firebase project at https://console.firebase.google.com/
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Get configuration from Project Settings
5. Add configuration to `.env.production`

### Step 4: Install Dependencies

```bash
# Create package.json (see DEPLOYMENT_GUIDE.md)
npm install
```

### Step 5: Remove Hardcoded Credentials

```bash
# Edit index.html
# Remove lines 87-93 (users array)
# Remove lines 253-262 (quickLogin function)
# Remove lines 299-318 (demo login buttons)
```

### Step 6: Create Production Build

```bash
npm run build
```

### Step 7: Deploy

Follow detailed instructions in [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [SECURITY_NOTICE.md](./SECURITY_NOTICE.md) | **READ FIRST** - Critical security issues and fixes |
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | Complete deployment instructions |
| [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md) | Pre-deployment checklist |
| [README.md](./README.md) | This file - Project overview |

## 🛠️ Development Setup

### Local Development

1. **For Demo/Development** (current CDN approach):
   ```bash
   # Simply open index.html in browser
   open index.html
   ```

2. **For Production-Ready Development**:
   ```bash
   # Set up proper build system
   npm install
   npm start
   # Application runs on http://localhost:3000
   ```

### Testing Credentials (Development Only - REMOVE FOR PRODUCTION)

Current demo credentials (INSECURE - FOR TESTING ONLY):
- Admin: admin@fieldandfactory.in / admin123
- Farm Manager: ravi@fieldandfactory.in / farm123
- Delivery Manager: priya@fieldandfactory.in / delivery123
- Production Manager: suresh@fieldandfactory.in / production123
- Auditor: kavitha@fieldandfactory.in / audit123

**⚠️ THESE MUST BE REMOVED AND REPLACED WITH FIREBASE AUTH BEFORE PRODUCTION**

## 📋 Pre-Production Checklist

Before deploying to production, ensure:

- [ ] Read [SECURITY_NOTICE.md](./SECURITY_NOTICE.md) completely
- [ ] All hardcoded credentials removed
- [ ] Firebase Authentication implemented
- [ ] Environment variables configured
- [ ] Production build created and tested
- [ ] Security rules deployed
- [ ] SSL certificate configured
- [ ] Domain configured
- [ ] Monitoring set up
- [ ] Backups configured
- [ ] Team trained

See [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md) for complete checklist.

## 🔒 Security Best Practices

### Implemented
- ✅ .gitignore for sensitive files
- ✅ Environment variable templates
- ✅ Security documentation

### Required Before Production
- ❌ Remove hardcoded credentials
- ❌ Implement Firebase Authentication
- ❌ Deploy Firestore security rules
- ❌ Deploy Storage security rules
- ❌ Enable HTTPS only
- ❌ Configure security headers
- ❌ Implement rate limiting
- ❌ Add input validation
- ❌ Set up error tracking
- ❌ Configure monitoring

## 🎭 User Roles & Permissions

### Admin
- Full system access
- User management
- All ERP modules
- Reports and analytics

### Farm Manager
- Production management
- Inventory control
- Harvest scheduling
- Quality control

### Delivery Manager
- Delivery management
- Route optimization
- Vehicle management
- Live tracking

### Production Manager
- Production planning
- Scheduling
- Resource planning
- Reports

### Auditor
- Audit reports
- Quality control
- Compliance tracking
- Read-only access to most modules

## 📊 System Modules

### Dashboard
- Real-time metrics
- Today's orders
- WhatsApp orders
- Quick actions

### Order Management
- Order creation
- Order tracking
- Status updates
- Invoice generation

### Inventory Management
- Stock tracking
- Harvest tracking
- Expiry management
- Low stock alerts

### Customer Management
- Customer database
- Order history
- B2B/B2C segmentation
- Communication history

### Delivery Management
- Delivery challan generation
- Route planning
- Vehicle assignment
- Track and trace

### Reports & Analytics
- Sales reports
- Inventory reports
- Production reports
- Financial reports

## 🌐 Deployment Options

### Option 1: Firebase Hosting (Recommended)
- Integrated with Firebase services
- Free SSL
- CDN included
- Easy deployment

### Option 2: Vercel
- Excellent performance
- Free SSL
- Simple deployment
- Good analytics

### Option 3: Netlify
- Simple deployment
- Free SSL
- Form handling
- Split testing

### Option 4: Traditional Hosting
- Apache/Nginx
- Full control
- Requires more setup
- Manual SSL configuration

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions for each option.

## 🔄 CI/CD Pipeline (Future Enhancement)

Recommended setup:
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Deploy
        run: firebase deploy
```

## 📞 Support & Contact

### For Deployment Issues
- Review [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- Check [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md)
- Review Firebase documentation

### For Security Issues
- Review [SECURITY_NOTICE.md](./SECURITY_NOTICE.md)
- Contact security team immediately
- Do not commit security fixes to public repository

## 📝 License

[Specify your license here]

## 🤝 Contributing

[Specify contribution guidelines if applicable]

## 📈 Roadmap

### Immediate (Pre-Production)
- [ ] Remove hardcoded credentials
- [ ] Implement Firebase Authentication
- [ ] Create production build system
- [ ] Deploy security rules
- [ ] Set up monitoring

### Phase 1 (Post-Launch)
- [ ] Mobile app (React Native)
- [ ] WhatsApp Business API integration
- [ ] Payment gateway integration
- [ ] Advanced reporting
- [ ] Automated notifications

### Phase 2 (Future)
- [ ] AI-powered demand forecasting
- [ ] Chatbot integration
- [ ] Recipe recommendations
- [ ] Customer portal
- [ ] Supplier integration

### Phase 3 (Long-term)
- [ ] Multi-farm support
- [ ] Franchise management
- [ ] Marketplace integration
- [ ] IoT sensor integration
- [ ] Blockchain traceability

## 🙏 Acknowledgments

- React team for the framework
- Firebase team for the platform
- Tailwind CSS for the styling system
- Lucide for the icon set

---

## ⚡ Next Steps

1. **Read Security Notice**: Open [SECURITY_NOTICE.md](./SECURITY_NOTICE.md)
2. **Review Deployment Guide**: Open [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
3. **Complete Checklist**: Use [PRODUCTION_READINESS_CHECKLIST.md](./PRODUCTION_READINESS_CHECKLIST.md)
4. **Fix Security Issues**: Remove hardcoded credentials
5. **Set Up Firebase**: Create production Firebase project
6. **Configure Environment**: Fill in `.env.production`
7. **Create Build**: Set up build system
8. **Deploy**: Follow deployment guide
9. **Monitor**: Set up monitoring and alerts
10. **Launch**: Go live!

---

**⚠️ IMPORTANT: DO NOT SKIP THE SECURITY REVIEW AND FIXES ⚠️**

This application contains critical security vulnerabilities that MUST be fixed before production deployment. See [SECURITY_NOTICE.md](./SECURITY_NOTICE.md) for details.

---

Last Updated: 2025-11-05
Version: 1.0.0-pre-production
