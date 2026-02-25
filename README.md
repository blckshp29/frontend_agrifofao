# FarmTrack - Agricultural Management App

A comprehensive farming management application with a glassmorphic design system.

## Features

### 🏠 Dashboard (Home)
- Weather widget with current conditions
- Quick action buttons (Schedule, Financials, Insights)
- Recent projects list with progress tracking

### ☁️ Weather Forecast
- Detailed current weather with wind, humidity, and precipitation
- Farming advisory based on weather conditions
- Hourly forecast slider
- 7-day forecast

### 💰 Financials Tracker
- Net profit display
- Income vs Expense bar chart
- Transaction list with color-coding (green for income, red for expenses)
- Add transaction modal with type selection
- PHP (₱) currency formatting

### 🌾 Farm Cycle Tracker
- Vertical timeline view of farming phases
- Icons for each phase (tractor, seedling, fertilizer bag, water drop, harvest)
- Status indicators (Completed, Today, Estimated)
- Progress percentage tracking
- Phase descriptions and dates

### 📊 Insights
- Cycle efficiency metrics
- Expense tracking with comparisons
- Net profit comparison charts
- AI-powered insights and recommendations

### 📅 Schedule
- Add new farming projects
- Project type, date, and zone selection
- Optional notes and weather requirements
- Checkbox for dry weather requirement

### 👤 Profile & Settings
- User avatar and information
- Quick stats (Hectares, Region, Join Date)
- Settings menu with options for:
  - Personal Info
  - Farm Settings
  - Financial Security
  - Notifications
  - Log Out

### 🔔 Notifications
- Tabbed interface (All, Weather, Farm Alerts)
- Unread indicators with glowing green dots
- Categorized alerts with icons
- Time stamps

### 🔐 Authentication
- Login page with email and password
- Signup page with farm details
- Glassmorphic form design
- Farm type selection (Rice, Corn, Coconut)

## Design System

### Glassmorphic Design
- 20% white fill with 30px background blur on all cards
- 24pt corner radius
- High-contrast white typography using Inter and Roboto fonts
- Green nature photo backgrounds with blur effect

### Typography
- Primary: Inter (Extra Bold, Bold, Semi Bold, Medium, Light, Regular)
- Secondary: Roboto
- Currency: Segoe UI

### Colors
- Primary Green: #7ad05a, #54811b
- Success: #3DAF13, #238f0e
- Warning: #d3ba2b
- Error: #e31616
- Info: #1729a3

### Icons
- Line-art farming icons (tractor 🚜, seedling 🌱, fertilizer 💼, water 💧)
- Lucide React icons for UI elements

### Currency
- All financial values use ₱ (PHP) symbol
- Format: ₱1,234.00

## Tech Stack

- React 18.3.1
- React Router 7.13.0
- Tailwind CSS 4.1.12
- Recharts 2.15.2 (for charts)
- Lucide React 0.487.0 (for icons)
- Motion 12.23.24 (for animations)

## Getting Started

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Navigation

- `/` - Home Dashboard
- `/weather` - Weather Forecast
- `/financials` - Financial Tracker
- `/farm-cycle` - Farm Cycle Timeline
- `/insights` - Analytics and Insights
- `/schedule` - Project Scheduling
- `/profile` - User Profile & Settings
- `/notifications` - Notification Center
- `/login` - Login Page
- `/signup` - Signup Page

## Features in Detail

### Home Dashboard
The main hub showing:
- Greeting with user avatar
- Large glassmorphic weather widget
- Three quick-action buttons
- Recent projects with progress indicators

### Weather Page
Comprehensive weather information:
- Current conditions with detailed metrics
- Farming advisory card in teal
- Horizontal hourly forecast
- 7-day forecast list

### Financials
Complete financial tracking:
- Net profit calculation
- Visual bar chart comparing income vs expenses
- Detailed transaction history
- Add transaction functionality

### Farm Cycle Tracker
Visual timeline of farming phases:
- Land Preparation
- Transplanting
- Fertilizer Application (1st & 2nd)
- Water Irrigation
- Harvesting
- Progress tracking with percentage
- "Done" badges for completed phases

### Insights
Data-driven farming insights:
- Expense efficiency tracking
- Season-over-season comparisons
- AI-powered recommendations
- Visual charts and metrics

### Profile
User management:
- Personal information
- Farm statistics
- Settings access
- Logout functionality

### Notifications
Stay updated with:
- Weather alerts
- Financial updates
- Farm cycle reminders
- Tabbed filtering
- Unread indicators

## Design Notes

All components follow the glassmorphic design pattern with:
- Backdrop blur effects
- Semi-transparent white backgrounds
- Prominent border highlights
- Shadow effects for depth
- High-contrast text for readability
- Nature-inspired green color palette
- Professional farming iconography
