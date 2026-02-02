# FixFlow - Machine Maintenance Platform

A modern, rule-based decision support system for preventive maintenance management in manufacturing. Built with Next.js 14 and designed for easy deployment.

## 🚀 Features

### Landing Page
- Modern glass morphism design with gradient color scheme
- Scroll-triggered animations
- Responsive mobile-first layout
- Problem-solution showcase
- Feature highlights
- How it works section

### Dashboard System
- **Demo Authentication** - Simple login for quick access
- **Machine Registry** - Track all production machines with detailed metadata
- **Maintenance Logs** - Record and manage maintenance activities
- **Health Score Calculator** - Rule-based algorithm for machine health assessment
- **Data Visualization** - Interactive charts for cost analysis, health distribution, and downtime trends
- **Search & Filters** - Find machines and logs quickly
- **Data Export** - Export data to CSV/JSON for backup and reporting
- **Alert System** - Notifications for critical machines and overdue maintenance

### Key Capabilities
- ✅ Search and filter machines/logs
- ✅ Export/import data (CSV, JSON)
- ✅ Real-time health score calculation
- ✅ Visual analytics (bar, pie, line charts)
- ✅ Alert notifications for critical conditions
- ✅ Fully responsive design
- ✅ LocalStorage data persistence
- ✅ Production-ready deployment configuration

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3.3.5
- **Language**: TypeScript
- **State Management**: React Hooks
- **Data Storage**: LocalStorage (client-side)
- **Animations**: CSS Keyframes + Intersection Observer

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd IDE_b1

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to view the application.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" (Vercel auto-detects Next.js settings)

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Manual Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
IDE_b1/
├── app/
│   ├── dashboard/
│   │   ├── page.tsx              # Dashboard home with charts
│   │   ├── registry/page.tsx     # Machine registry
│   │   ├── logs/page.tsx         # Maintenance logs
│   │   └── layout.tsx            # Dashboard layout with sidebar
│   ├── login/page.tsx            # Login page
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── Navbar.tsx                # Navigation bar
│   ├── Hero.tsx                  # Hero section
│   ├── Problem.tsx               # Problem showcase
│   ├── Features.tsx              # Feature cards
│   ├── HowItWorks.tsx            # Process explanation
│   ├── Solution.tsx              # Solution benefits
│   ├── DashboardPreview.tsx      # Dashboard preview section
│   ├── Footer.tsx                # Footer with contact
│   ├── Charts.tsx                # Reusable chart components
│   └── AlertBanner.tsx           # Critical alert notifications
├── utils/
│   ├── mockData.ts               # Mock data and health score logic
│   └── exportData.ts             # Export/import utilities
├── hooks/
│   └── useScrollAnimation.ts     # Scroll animation hook
├── tailwind.config.js            # Tailwind configuration
├── vercel.json                   # Vercel deployment config
└── package.json
```

## 🎯 Key Features Explained

### Health Score Calculation
Rule-based algorithm evaluates machines based on:
1. Maintenance delay (last check date)
2. Repeated issues (same problem occurring multiple times)
3. Total downtime (cumulative hours)
4. Cost trend (maintenance expenses)
5. Emergency vs routine ratio

Scores range from 0-100:
- **70-100**: Good (green)
- **40-69**: Attention (yellow)
- **0-39**: Critical (red)

### Data Export/Import
- Export machines and logs to CSV or JSON
- Import machines from JSON files
- Automatic data backup via browser storage

### Search & Filters
- Search by machine name, ID, or action description
- Filter by machine type, issue type, or specific machine
- Real-time results updating

### Alert System
- Banner notifications for critical machines
- Overdue maintenance warnings
- Dismissible alerts across dashboard pages

## 🎨 Design System

### Colors
- Primary Dark: `#0f0f23`
- Primary Blue: `#3b82f6`
- Accent Purple: `#a855f7`
- Accent Cyan: `#06b6d4`

### Animations
- Float, slide-up, slide-in, fade-in, scale-in
- Scroll-triggered animations
- Smooth transitions (700ms-1000ms)

### Components
- Glass morphism panels
- Gradient backgrounds
- Shadow glow effects
- Responsive grids

## 🔒 Security Note

This is a **demo application** using:
- Client-side authentication (LocalStorage)
- Mock data (no backend)
- No sensitive data handling

For production use, implement:
- Real authentication (JWT, OAuth)
- Backend API with database
- Input sanitization
- HTTPS enforcement

## 📝 AICTE Compliance

This platform is developed as an AICTE-approved student innovation project demonstrating:
- Rule-based decision support (NOT machine learning)
- Preventive maintenance strategies
- Digital transformation in manufacturing
- Educational prototype for demonstration

## 🤝 Contributing

This is a student project. For academic collaboration:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📧 Contact

**Demo Contact**: contact@fixflow.demo

## 📄 License

Educational prototype - AICTE Student Innovation Project 2026

---

Built with ❤️ by engineering students | Powered by rule-based intelligence
