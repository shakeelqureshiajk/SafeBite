# SafeBite - Food Nutrition Analysis and Personalized Meal Planning Application

## 🌟 Overview

SafeBite is a comprehensive nutrition analysis and meal planning application that combines AI-powered food analysis with personalized meal planning capabilities. The application helps users make informed food choices and create customized meal plans based on their health goals, dietary preferences, and lifestyle.

## ✨ Key Features

### 🔍 **Food Analysis**
- **Smart Nutrition Analysis**: Get detailed nutritional information for any food item
- **Image Recognition**: Upload food images for instant analysis
- **Health-Condition Aware**: Personalized recommendations based on health conditions
- **Alternative Suggestions**: Discover healthier food alternatives
- **Real-time Analysis**: Instant results with comprehensive nutritional breakdown

### 🍽️ **Meal Planning**
- **Personalized 7-Day Meal Plans**: Customized based on your goals and preferences
- **Goal-Oriented Planning**: Support for weight loss, muscle gain, maintenance, and more
- **Dietary Preferences**: Accommodates vegetarian, vegan, halal, dairy-free, and other preferences
- **Health Condition Support**: Plans tailored to diabetes, hypertension, and other conditions
- **PDF Export**: Download your meal plans as PDF documents
- **Shopping List Generation**: Automatic shopping lists for your meal plans

### 🔐 **User Authentication**
- **Secure Authentication**: Email/password authentication via Supabase
- **User Profiles**: Manage personal information and preferences
- **Session Management**: Persistent login sessions
- **Profile Management**: Update personal details and health information

### 📱 **Modern UI/UX**
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme**: Adaptive theming with system preferences
- **Accessibility**: WCAG compliant design
- **Smooth Animations**: Polished user experience with smooth transitions
- **Intuitive Navigation**: Easy-to-use interface with clear navigation

## 🏗️ Architecture

### **Frontend Stack**
- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript 5.8.3** - Type-safe development
- **Vite 5.4.19** - Fast build tool and development server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### **Backend & Services**
- **Supabase 2.75.0** - Authentication and user management
- **n8n Workflows** - AI-powered food analysis and meal planning
- **React Query 5.83.0** - Server state management
- **jsPDF 2.5.2** - PDF generation for meal plans

### **Development Tools**
- **ESLint** - Code linting and quality assurance
- **TypeScript ESLint** - TypeScript-specific linting rules
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) 
- **npm** or **bun** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd safebite
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

   The application will be available at local host with port

## 📁 Project Structure

```
safebite/
├── public/
│   ├── safebiteIcon.JPG          # Application logo
│   └── vite.svg                  # Vite logo
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── ui/                   # Base UI components (Radix UI)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ...
│   │   ├── AuthPage.tsx          # Authentication page
│   │   ├── FoodAnalysis.tsx     # Food analysis component
│   │   ├── ImageUpload.tsx       # Image upload component
│   │   ├── MealPlanDisplay.tsx   # Meal plan display
│   │   ├── MealPlanForm.tsx     # Meal plan form
│   │   ├── NutritionDisplay.tsx # Nutrition results display
│   │   ├── ResultsView.tsx       # Results page wrapper
│   │   └── SiteHeader.tsx       # Site navigation header
│   ├── hooks/                    # Custom React hooks
│   │   └── use-toast.ts          # Toast notification hook
│   ├── integrations/             # External service integrations
│   │   └── supabase/
│   │       └── client.ts         # Supabase client configuration
│   ├── lib/                      # Utility libraries
│   │   ├── pdfGenerator.tsx      # PDF generation utilities
│   │   └── utils.ts              # General utilities
│   ├── pages/                    # Application pages
│   │   ├── Home.tsx              # Landing page
│   │   ├── Index.tsx             # Food analysis page
│   │   ├── MealPlanner.tsx       # Meal planning page
│   │   ├── NotFound.tsx          # 404 error page
│   │   └── profile.tsx           # User profile page
│   ├── App.tsx                   # Main application component
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── .env                          # Environment variables (create this)
├── components.json               # shadcn/ui configuration
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── vite.config.ts                # Vite configuration
```

## 🎯 Core Features Deep Dive

### 1. **Food Analysis System**

#### **Input Methods**
- **Text Input**: Enter food names manually
- **Image Upload**: Upload food photos for analysis
- **Camera Capture**: Take photos directly with device camera
- **Health Conditions**: Specify health conditions for personalized analysis

#### **Analysis Process**
1. User provides food name and/or image
2. Optional health condition for personalization
3. Data sent to n8n workflow for AI analysis
4. Comprehensive nutritional breakdown returned
5. Personalized recommendations based on health conditions

#### **Results Display**
- **Nutritional Facts**: Calories, macronutrients, vitamins, minerals
- **Health Effects**: Positive and potential side effects
- **AI Recommendations**: Personalized advice based on health conditions
- **Alternative Suggestions**: Healthier food alternatives
- **Analysis Timestamp**: When the analysis was performed

### 2. **Meal Planning System**

#### **Personalization Options**
- **Basic Information**: Name, age, gender, height, weight
- **Goals**: Weight loss, muscle gain, maintenance, etc.
- **Dietary Preferences**: Vegetarian, vegan, halal, dairy-free, etc.
- **Health Conditions**: Diabetes, hypertension, allergies, etc.
- **Meal Frequency**: 2-5 meals per day
- **Lifestyle Factors**: Activity level, dietary restrictions

#### **Plan Generation**
1. User fills out comprehensive form
2. Data sent to n8n meal planning workflow
3. AI generates personalized 7-day meal plan
4. Plan includes breakfast, lunch, dinner, and snacks
5. Shopping list automatically generated
6. PDF export available for offline use

#### **Plan Features**
- **Daily Breakdown**: Complete daily meal plans
- **Nutritional Information**: Calorie and nutrient breakdowns
- **Shopping Lists**: Organized by category
- **Alternative Options**: Substitutions for dietary preferences
- **Regeneration**: Create new plans with different parameters

### 3. **User Authentication & Profiles**

#### **Authentication Features**
- **Email/Password**: Secure authentication via Supabase
- **Session Management**: Persistent login sessions
- **Password Recovery**: Email-based password reset
- **Account Verification**: Email verification for new accounts

#### **Profile Management**
- **Personal Information**: Name, age, gender, contact details
- **Health Information**: Height, weight, health conditions
- **Dietary Preferences**: Food preferences and restrictions
- **Goal Tracking**: Health and fitness goals

## 🔧 Configuration

### **Environment Variables**

Create a `.env` file in the project root:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### **Supabase Setup**

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Configure Authentication**
   - Go to Authentication → Settings
   - Enable email authentication
   - Configure email templates (optional)
   - Set up email confirmation (recommended for production)

3. **Database Setup**
   - No additional tables required
   - Authentication handled by Supabase Auth
   - User metadata stored automatically

### **n8n Workflow Configuration**

The application uses n8n workflows for AI processing:

#### **Food Analysis Webhook**
- **URL**: `https://n8n-vps.techbize.com/webhook/food-analysis`
- **Method**: POST
- **Content-Type**: multipart/form-data
- **Required Fields**: At least one of `food_name` or `food_image`
- **Optional Fields**: `health_condition`

#### **Meal Planning Webhook**
- **URL**: `https://n8n-vps.techbize.com/webhook/meal-plan-generator`
- **Method**: POST
- **Content-Type**: application/json
- **Required Fields**:Form fields for personalized planning

## 📱 Usage Guide

### **Getting Started**

1. **Visit the Application**
   - Open `http://localhost:port` in your browser
   - You'll see the SafeBite landing page

2. **Sign Up/Sign In (Optional)**
   - Click the profile icon in the top right
   - Choose "Sign In" to create an account
   - Or continue without signing in

3. **Explore Features**
   - **Food Analysis**: Click "Start Food Analysis"
   - **Meal Planning**: Click "Create Meal Plan"

### **Food Analysis Workflow**

1. **Navigate to Food Analysis**
   - Click "Start Food Analysis" from the home page
   - Or use the navigation menu

2. **Provide Food Information**
   - Enter food name (e.g., "Apple", "Chicken Breast")
   - Or upload an image of the food
   - Optionally specify health conditions

3. **Get Analysis Results**
   - Click "Analyze Food" button
   - Wait for AI processing
   - Review comprehensive nutritional analysis

4. **Review Results**
   - Nutritional information
   - Health effects and recommendations
   - Alternative food suggestions
   - Personalized advice based on health conditions

### **Meal Planning Workflow**

1. **Navigate to Meal Planning**
   - Click "Create Meal Plan" from the home page
   - Or use the navigation menu

2. **Fill Out Personal Information**
   - **Required Fields**: Name, age, gender, height, weight, goal, food preference
   - **Optional Fields**: Health conditions, allergies
   - **Preferences**: Number of meals per day

3. **Generate Meal Plan**
   - Click "Generate Meal Plan" button
   - Wait for AI processing
   - Review your personalized 7-day plan

4. **Use Your Meal Plan**
   - View daily meal breakdowns
   - Download as PDF for offline use
   - Generate shopping lists
   - Regenerate with different preferences

## 🛠️ Development

### **Available Scripts**

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Development with bun
bun dev              # Start development server
bun build            # Build for production
bun preview          # Preview production build
```

### **Code Quality**

- **ESLint**: Configured with React and TypeScript rules
- **TypeScript**: Strict type checking enabled
- **Prettier**: Code formatting (if configured)
- **Husky**: Git hooks for quality assurance (optional)

### **Development Guidelines**

1. **Component Structure**
   - Use functional components with hooks
   - Implement proper TypeScript types
   - Follow React best practices

2. **Styling**
   - Use Tailwind CSS classes
   - Follow design system patterns
   - Ensure responsive design

3. **State Management**
   - Use React Query for server state
   - Local state with useState/useReducer
   - Context for global state when needed

## 🚀 Deployment

### **Build for Production**

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### **Deployment Options**

#### **Vercel (Recommended)**
1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

#### **Netlify**
1. Connect repository or drag & drop build folder
2. Set environment variables
3. Configure build settings

#### **GitHub Pages**
1. Use GitHub Actions for automated deployment
2. Set up workflow for build and deploy
3. Configure environment variables

#### **AWS S3 + CloudFront**
1. Build the project locally
2. Upload to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain

### **Environment Variables for Production**

Set these in your deployment platform:

```env
VITE_SUPABASE_URL=your_production_supabase_url
VITE_SUPABASE_ANON_KEY=your_production_supabase_anon_key
```

### **Deployment Checklist**

- ✅ Environment variables configured
- ✅ Supabase project set up
- ✅ n8n workflows accessible
- ✅ CORS settings configured
- ✅ SSL certificate installed
- ✅ Custom domain configured (optional)
- ✅ Analytics tracking (optional)

## 🧪 Testing

### **Manual Testing**

#### **Food Analysis Testing**
1. **Text Input Only**
   - Enter food name: "Apple"
   - Verify analysis results
   - Check nutritional information

2. **Image Upload Only**
   - Upload food image
   - Verify image processing
   - Check analysis accuracy

3. **Combined Input**
   - Enter food name and upload image
   - Verify enhanced analysis
   - Check personalized recommendations

4. **Health Conditions**
   - Add health condition: "diabetes"
   - Verify personalized advice
   - Check alternative suggestions

#### **Meal Planning Testing**
1. **Basic Information**
   - Fill required fields
   - Verify form validation
   - Check meal plan generation

2. **Dietary Preferences**
   - Test vegetarian option
   - Test vegan option
   - Test halal option

3. **Health Conditions**
   - Add diabetes condition
   - Add hypertension condition
   - Verify appropriate meal plans

4. **PDF Generation**
   - Generate meal plan
   - Download PDF
   - Verify PDF content

#### **Authentication Testing**
1. **Sign Up**
   - Create new account
   - Verify email confirmation
   - Check profile creation

2. **Sign In**
   - Login with credentials
   - Verify session persistence
   - Check profile access

3. **Sign Out**
   - Logout functionality
   - Session cleanup
   - Redirect to home

### **Error Handling Testing**
1. **Network Errors**
   - Test offline scenarios
   - Verify error messages
   - Check retry mechanisms

2. **Validation Errors**
   - Test empty form submissions
   - Verify required field validation
   - Check image upload validation

3. **API Errors**
   - Test invalid responses
   - Verify error handling
   - Check user feedback

## 🔒 Security Considerations

### **Data Protection**
- **No Sensitive Data Storage**: Health information not stored permanently
- **Secure Authentication**: Supabase handles authentication securely
- **HTTPS Only**: All communications encrypted
- **Input Validation**: Client and server-side validation

### **Privacy**
- **Minimal Data Collection**: Only necessary user information
- **No Tracking**: No analytics or user behavior tracking
- **Local Processing**: Images processed locally before upload
- **Secure Transmission**: All data encrypted in transit

### **Best Practices**
- **Environment Variables**: Sensitive data in environment variables
- **CORS Configuration**: Proper cross-origin resource sharing
- **Input Sanitization**: All user inputs sanitized
- **Error Handling**: No sensitive information in error messages

## 🤝 Contributing

### **How to Contribute**

1. **Fork the Repository**
   ```bash
   git clone <your-fork-url>
   cd safebite
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make Changes**
   - Follow coding standards
   - Add tests for new features
   - Update documentation

4. **Commit Changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```

5. **Push to Branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Create Pull Request**
   - Open pull request on GitHub
   - Describe changes clearly
   - Request code review

### **Development Guidelines**

- **Code Style**: Follow existing code patterns
- **TypeScript**: Use proper type definitions
- **Testing**: Add tests for new features
- **Documentation**: Update README for new features
- **Performance**: Consider performance implications

### **Issue Reporting**

When reporting issues, please include:
- **Description**: Clear description of the issue
- **Steps to Reproduce**: Detailed reproduction steps
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Environment**: Browser, OS, version information
- **Screenshots**: Visual evidence if applicable


## 🙏 Acknowledgments

- **Supabase** - Authentication and backend services
- **n8n** - Workflow automation and AI processing
- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first CSS framework
- **React Team** - Amazing React framework
- **Vite Team** - Fast build tool
- **TypeScript Team** - Type-safe JavaScript

## 📞 Support

### **Getting Help**

1. **Documentation**: Check this README and setup instructions
2. **Issues**: Open an issue on GitHub
3. **Discussions**: Use GitHub Discussions for questions
4. **Email**: Contact the development team

### **Common Issues**

#### **Authentication Issues**
- Verify Supabase credentials
- Check email confirmation settings
- Ensure CORS is configured properly

#### **Analysis Not Working**
- Check n8n workflow status
- Verify webhook URLs
- Test with different inputs

#### **Build Issues**
- Clear node_modules and reinstall
- Check Node.js version compatibility
- Verify environment variables

#### **Deployment Issues**
- Check environment variables
- Verify build output
- Test locally first

## 🔮 Future Roadmap

### **Planned Features**
- **Nutrition History**: Track food analysis history
- **Goal Tracking**: Monitor health and fitness goals
- **Social Features**: Share meal plans and recipes
- **Mobile App**: Native mobile applications
- **Advanced Analytics**: Detailed nutrition insights
- **Recipe Integration**: Connect with recipe databases
- **Barcode Scanning**: Scan product barcodes for analysis
- **Multi-language Support**: Internationalization

### **Technical Improvements**
- **Performance Optimization**: Faster loading times
- **Offline Support**: Work without internet connection
- **Progressive Web App**: Enhanced mobile experience
- **Advanced Caching**: Better data management
- **Real-time Updates**: Live nutrition information
- **AI Improvements**: More accurate analysis

---

<div align="center">
  <p>Made with ❤️ by the SafeBite Team</p>
  <p>© 2025 SafeBite. All rights reserved.</p>
</div>