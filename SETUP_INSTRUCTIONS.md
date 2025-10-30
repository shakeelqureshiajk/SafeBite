# SafeBite - Complete Setup Instructions

## 📋 Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Supabase Setup](#supabase-setup)
4. [n8n Workflow Configuration](#n8n-workflow-configuration)
5. [Frontend Setup](#frontend-setup)
6. [Environment Configuration](#environment-configuration)
7. [Development Workflow](#development-workflow)
8. [Testing Guide](#testing-guide)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

SafeBite is a comprehensive nutrition analysis and meal planning application that combines:
- **AI-powered food analysis** via n8n workflows
- **Personalized meal planning** with 7-day customized plans
- **User authentication** via Supabase
- **Modern React frontend** with TypeScript and Tailwind CSS


## 🔧 Prerequisites

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v8 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

### Recommended Tools
- **nvm** (Node Version Manager) - [Install](https://github.com/nvm-sh/nvm)
- **Bun** (Alternative package manager) - [Install](https://bun.sh/)
- **Postman** (API testing) - [Download](https://www.postman.com/)

### System Requirements
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space
- **Internet**: Required for Supabase and n8n workflows

---

## 🗄️ Supabase Setup

### Step 1: Create Supabase Project

1. **Sign up/Login to Supabase**
   - Go to [supabase.com](https://supabase.com)
   - Click "Start your project"
   - Sign up with GitHub, Google, or email

2. **Create New Project**
   - Click "New Project"
   - Choose organization
   - Enter project details:
     - **Name**: `safebite` (or your preferred name)
     - **Database Password**: Generate strong password
     - **Region**: Choose closest to your users
   - Click "Create new project"

3. **Wait for Setup**
   - Project creation takes 2-3 minutes
   - You'll see the project dashboard when ready

### Step 2: Configure Authentication

1. **Navigate to Authentication**
   - In your Supabase dashboard
   - Go to "Authentication" → "Settings"

2. **Enable Email Authentication**
   - Under "Auth Providers"
   - Enable "Email" provider
   - Configure email templates (optional)

3. **Configure Email Settings**
   - **Site URL**: `http://localhost:5173` (for development)
   - **Redirect URLs**: Add your domain for production
   - **Email Confirmation**: Enable for production

4. **Set Up Email Templates** (Optional)
   - Go to "Authentication" → "Email Templates"
   - Customize confirmation email
   - Customize password reset email

### Step 3: Get API Credentials

1. **Navigate to API Settings**
   - Go to "Settings" → "API"

2. **Copy Required Credentials**
   - **Project URL**: `https://xxxx.supabase.co`
   - **Anon/Public Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

3. **Save Credentials**
   - Store these securely
   - You'll need them for environment variables

### Step 4: Configure Row Level Security (Optional)

1. **Go to Authentication Policies**
   - Navigate to "Authentication" → "Policies"

2. **Create User Profile Policy** (Optional)
   ```sql
   -- Allow users to read their own profile
   CREATE POLICY "Users can view own profile" ON auth.users
   FOR SELECT USING (auth.uid() = id);
   
   -- Allow users to update their own profile
   CREATE POLICY "Users can update own profile" ON auth.users
   FOR UPDATE USING (auth.uid() = id);
   ```

---

## ⚙️ n8n Workflow Configuration

### Step 1: Access n8n Instance

1. **Navigate to n8n**
   - Go to `https://n8n-vps.techbize.com`
   - Login with provided credentials

2. **Verify Workflows**
   - Check that these workflows exist and are active:
     - `food-analysis` webhook
     - `meal-plan-generator` webhook

### Step 2: Food Analysis Webhook

**Endpoint**: `https://n8n-vps.techbize.com/webhook/food-analysis`

**Required Configuration**:
```json
{
  "method": "POST",
  "contentType": "multipart/form-data",
  "fields": {
    "food_name": "string (optional)",
    "health_condition": "string (optional)", 
    "food_image": "file (optional, max 10MB)"
  }
}
```

**Expected Response Format**:
```json
{
  "success": true,
  "food": {
    "name": "Apple",
    "nutrition": {
      "calories": 95,
      "carbs": 25,
      "fiber": 4,
      "protein": 0.5,
      "fat": 0.3,
      "sugar": 19
    },
    "effects": "Rich in fiber and vitamin C, supports immune system",
    "side_effects": "High sugar content may affect blood glucose"
  },
  "ai_analysis": {
    "recommendation": "Great choice for a healthy snack. Consider pairing with protein for balanced nutrition.",
    "health_condition": "diabetes",
    "alternatives": ["Berries", "Citrus fruits", "Green vegetables"],
    "analyzed_at": "2025-01-17T12:00:00.000Z"
  }
}
```

### Step 3: Meal Planning Webhook

**Endpoint**: `https://n8n-vps.techbize.com/webhook/meal-plan-generator`

**Required Configuration**:
```json
{
  "method": "POST",
  "contentType": "application/json",
  "body": {
    "name": "string (required)",
    "age": "string (required)",
    "gender": "string (required)",
    "height": "string (required)",
    "weight": "string (required)",
    "goal": "string (required)",
    "food_preference": "string (required)",
    "health_condition": "string (optional)",
    "allergies": "string (optional)",
    "meals_per_day": "string (required)"
  }
}
```

**Expected Response Format**:
```json
{
  "success": true,
  "meal_plan": {
    "user_name": "John Doe",
    "goal": "Weight Loss",
    "duration": "7 days",
    "daily_calories": 1800,
    "days": [
      {
        "day": "Monday",
        "meals": [
          {
            "meal": "Breakfast",
            "time": "8:00 AM",
            "food": "Oatmeal with berries",
            "calories": 350,
            "nutrition": {
              "carbs": 45,
              "protein": 12,
              "fat": 8
            }
          }
        ]
      }
    ],
    "shopping_list": [
      {
        "category": "Produce",
        "items": ["Apples", "Bananas", "Spinach"]
      }
    ]
  }
}
```

### Step 4: Test Webhooks

1. **Test Food Analysis Webhook**
   ```bash
   curl -X POST https://n8n-vps.techbize.com/webhook/food-analysis \
     -F "food_name=Apple" \
     -F "health_condition=diabetes"
   ```

2. **Test Meal Planning Webhook**
   ```bash
   curl -X POST https://n8n-vps.techbize.com/webhook/meal-plan-generator \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "age": "30",
       "gender": "male",
       "height": "175",
       "weight": "70",
       "goal": "Weight Loss",
       "food_preference": "Vegetarian",
       "meals_per_day": "3"
     }'
   ```

---

## 💻 Frontend Setup

### Step 1: Clone Repository

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd safebite

# Verify you're in the correct directory
ls -la
# Should see: package.json, src/, public/, etc.
```

### Step 2: Install Dependencies

**Using npm**:
```bash
npm install
```

**Using bun** (faster):
```bash
bun install
```

**Using yarn**:
```bash
yarn install
```

### Step 3: Verify Installation

```bash
# Check if all dependencies installed correctly
npm list --depth=0

# Should see all required packages without errors
```

### Step 4: Check Node.js Version

```bash
# Check Node.js version
node --version
# Should be v16 or higher

# Check npm version
npm --version
# Should be v8 or higher
```

---

## 🔐 Environment Configuration

### Step 1: Create Environment File

```bash
# Create .env file in project root
touch .env
# or on Windows: type nul > .env
```

### Step 2: Add Environment Variables

Create `.env` file with your Supabase credentials:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: Development settings
VITE_APP_ENV=development
VITE_DEBUG_MODE=true
```

### Step 3: Verify Environment Variables

```bash
# Check if .env file exists
ls -la .env

# Verify file contents (don't commit this file!)
cat .env
```

### Step 4: Test Configuration

```bash
# Start development server
npm run dev

# Check browser console for any configuration errors
# Should see no Supabase connection errors
```

---

## 🚀 Development Workflow

### Step 1: Start Development Server

```bash
# Start development server
npm run dev

# Alternative with bun
bun dev

# Server will start on http://localhost:5173
```

### Step 2: Verify Application

1. **Open Browser**
   - Navigate to `http://localhost:5173`
   - Should see SafeBite landing page

2. **Check Console**
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Should see no critical errors

3. **Test Navigation**
   - Click "Start Food Analysis"
   - Click "Create Meal Plan"
   - Verify pages load correctly

### Step 3: Development Commands

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

### Step 4: Code Quality Checks

```bash
# Run ESLint
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix

# Check TypeScript types
npx tsc --noEmit

# Build and test
npm run build
npm run preview
```

---

## 🧪 Testing Guide

### Step 1: Manual Testing Checklist

#### **Authentication Testing**
- [ ] Sign up with valid email
- [ ] Sign in with correct credentials
- [ ] Sign out functionality
- [ ] Password reset (if configured)
- [ ] Email confirmation (if enabled)

#### **Food Analysis Testing**
- [ ] Text input only: "Apple"
- [ ] Image upload only: Upload food image
- [ ] Combined input: Text + image
- [ ] Health condition: Add "diabetes"
- [ ] Error handling: Invalid inputs
- [ ] Network errors: Offline testing

#### **Meal Planning Testing**
- [ ] Fill all required fields
- [ ] Test form validation
- [ ] Generate meal plan
- [ ] Download PDF
- [ ] Test different dietary preferences
- [ ] Test health conditions

#### **UI/UX Testing**
- [ ] Responsive design: Mobile, tablet, desktop
- [ ] Navigation: All pages accessible
- [ ] Loading states: Proper loading indicators
- [ ] Error messages: Clear error feedback
- [ ] Accessibility: Keyboard navigation

### Step 2: Browser Testing

#### **Supported Browsers**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers

#### **Device Testing**
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

### Step 3: API Testing

#### **Food Analysis API**
```bash
# Test with curl
curl -X POST https://n8n-vps.techbize.com/webhook/food-analysis \
  -F "food_name=Apple" \
  -F "health_condition=diabetes"
```

#### **Meal Planning API**
```bash
# Test with curl
curl -X POST https://n8n-vps.techbize.com/webhook/meal-plan-generator \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "age": "30",
    "gender": "male",
    "height": "175",
    "weight": "70",
    "goal": "Weight Loss",
    "food_preference": "Vegetarian",
    "meals_per_day": "3"
  }'
```

---

## 🚀 Deployment

### Step 1: Build for Production

```bash
# Build the application
npm run build

# Verify build output
ls -la dist/
# Should see index.html, assets/, etc.
```

### Step 2: Choose Deployment Platform

#### **Option A: Vercel (Recommended)**

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Configure Environment Variables**
   - Go to Vercel dashboard
   - Project Settings → Environment Variables
   - Add `VITE_SUPABASE_URL`
   - Add `VITE_SUPABASE_ANON_KEY`

#### **Option B: Netlify**

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

3. **Configure Environment Variables**
   - Netlify dashboard → Site Settings
   - Environment Variables
   - Add required variables

#### **Option C: GitHub Pages**

1. **Install GitHub Pages Action**
   ```yaml
   # .github/workflows/deploy.yml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [ main ]
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - uses: actions/setup-node@v2
           with:
             node-version: '18'
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

### Step 3: Configure Production Environment

1. **Update Supabase Settings**
   - Change Site URL to production domain
   - Update Redirect URLs
   - Enable email confirmation

2. **Test Production Deployment**
   - Verify all features work
   - Test authentication
   - Test API endpoints
   - Check mobile responsiveness

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### **1. Supabase Connection Issues**

**Error**: `Failed to connect to Supabase`

**Solutions**:
- [ ] Verify `VITE_SUPABASE_URL` is correct
- [ ] Verify `VITE_SUPABASE_ANON_KEY` is correct
- [ ] Check Supabase project is active
- [ ] Verify CORS settings in Supabase

**Debug Steps**:
```bash
# Check environment variables
echo $VITE_SUPABASE_URL
echo $VITE_SUPABASE_ANON_KEY

# Test Supabase connection
curl -H "apikey: YOUR_ANON_KEY" \
     -H "Authorization: Bearer YOUR_ANON_KEY" \
     https://YOUR_PROJECT_ID.supabase.co/rest/v1/
```

#### **2. n8n Webhook Issues**

**Error**: `Failed to analyze food`

**Solutions**:
- [ ] Verify webhook URLs are correct
- [ ] Check n8n workflows are active
- [ ] Test webhooks with curl/Postman
- [ ] Check n8n execution logs

**Debug Steps**:
```bash
# Test food analysis webhook
curl -X POST https://n8n-vps.techbize.com/webhook/food-analysis \
  -F "food_name=Apple"

# Test meal planning webhook
curl -X POST https://n8n-vps.techbize.com/webhook/meal-plan-generator \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","age":"30","gender":"male","height":"175","weight":"70","goal":"Weight Loss","food_preference":"Vegetarian","meals_per_day":"3"}'
```

#### **3. Build Issues**

**Error**: `Build failed`

**Solutions**:
- [ ] Clear node_modules and reinstall
- [ ] Check Node.js version compatibility
- [ ] Verify all dependencies installed
- [ ] Check for TypeScript errors

**Debug Steps**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Check for TypeScript errors
npx tsc --noEmit

# Build with verbose output
npm run build -- --verbose
```

#### **4. Authentication Issues**

**Error**: `Authentication failed`

**Solutions**:
- [ ] Check Supabase Auth is enabled
- [ ] Verify email provider configuration
- [ ] Check email confirmation settings
- [ ] Verify redirect URLs

**Debug Steps**:
```bash
# Check Supabase Auth settings
# Go to Supabase Dashboard → Authentication → Settings
# Verify Email provider is enabled
# Check Site URL and Redirect URLs
```

#### **5. Image Upload Issues**

**Error**: `Image upload failed`

**Solutions**:
- [ ] Check file size (max 10MB)
- [ ] Verify file type is image
- [ ] Check browser console for errors
- [ ] Test with different image formats

**Debug Steps**:
```javascript
// Check file size
console.log('File size:', file.size);

// Check file type
console.log('File type:', file.type);

// Test with different image
// Try PNG, JPG, WebP formats
```

#### **6. PDF Generation Issues**

**Error**: `PDF generation failed`

**Solutions**:
- [ ] Check jsPDF dependency
- [ ] Verify meal plan data structure
- [ ] Check browser compatibility
- [ ] Test with different browsers

**Debug Steps**:
```javascript
// Check if jsPDF is loaded
console.log('jsPDF available:', typeof jsPDF !== 'undefined');

// Check meal plan data
console.log('Meal plan data:', mealPlan);
```

### Performance Issues

#### **Slow Loading**
- [ ] Check network connection
- [ ] Verify API response times
- [ ] Check for large images
- [ ] Optimize bundle size

#### **Memory Issues**
- [ ] Check for memory leaks
- [ ] Verify image compression
- [ ] Check for infinite loops
- [ ] Monitor browser memory usage

### Browser Compatibility

#### **Internet Explorer**
- [ ] Not supported (use modern browsers)
- [ ] Recommend Chrome, Firefox, Safari, Edge

#### **Mobile Browsers**
- [ ] Test on iOS Safari
- [ ] Test on Android Chrome
- [ ] Check touch interactions
- [ ] Verify responsive design

---

## 📞 Support and Resources

### Getting Help

1. **Documentation**
   - This setup guide
   - README.md file
   - Code comments and inline documentation

2. **Community Support**
   - GitHub Issues
   - GitHub Discussions
   - Stack Overflow

3. **Direct Support**
   - Contact development team
   - Email support
   - Video calls for complex issues

### Useful Resources

- **Supabase Documentation**: [supabase.com/docs](https://supabase.com/docs)
- **React Documentation**: [react.dev](https://react.dev)
- **TypeScript Documentation**: [typescriptlang.org](https://www.typescriptlang.org)
- **Tailwind CSS Documentation**: [tailwindcss.com](https://tailwindcss.com)
- **Vite Documentation**: [vitejs.dev](https://vitejs.dev)

### Development Tools

- **VS Code Extensions**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Importer
  - Prettier - Code formatter
  - ESLint

- **Browser Extensions**:
  - React Developer Tools
  - Redux DevTools
  - Supabase DevTools

---

## ✅ Final Checklist

### Pre-Deployment Checklist
- [ ] All environment variables configured
- [ ] Supabase project set up and tested
- [ ] n8n workflows active and tested
- [ ] Application builds without errors
- [ ] All features tested manually
- [ ] Mobile responsiveness verified
- [ ] Cross-browser compatibility tested
- [ ] Performance optimized
- [ ] Security measures in place
- [ ] Documentation updated

### Post-Deployment Checklist
- [ ] Production environment variables set
- [ ] Domain configured (if applicable)
- [ ] SSL certificate installed
- [ ] Analytics tracking (if applicable)
- [ ] Error monitoring set up
- [ ] Backup procedures in place
- [ ] Monitoring and alerting configured
- [ ] User feedback collection set up

---

<div align="center">
  <p><strong>🎉 Congratulations! You've successfully set up SafeBite!</strong></p>
  <p>Your nutrition analysis and meal planning application is ready to help users make healthier food choices.</p>
</div>