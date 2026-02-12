# Job Board Interface - Frontend Assignment

A modern, responsive job listing application built with React and Vite. This project demonstrates frontend fundamentals including state management, filtering logic, search functionality, and responsive design.

## 🎯 Features

- **Real-time Search**: Search job titles with instant results and keyword highlighting
- **Advanced Filtering**: Filter by location (Remote/On-site) and job type (Internship/Full-time)
- **Alphabetical Sorting**: Optional A-Z sorting of job listings
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Modern UI**: Bold editorial aesthetic with smooth animations and transitions
- **Zero Results State**: Helpful messaging when no jobs match the criteria

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd job-listing-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to Netlify, or use the Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 🏗️ Project Structure

```
src/
├── App.jsx          # Main application component with all logic
├── App.css          # Styling with modern CSS
├── main.jsx         # React entry point
└── index.html       # HTML template
```

## 🎨 Design Decisions

### Color Palette
- Primary: `#FF6B35` (Vibrant Orange)
- Secondary: `#004E89` (Deep Blue)
- Accent: `#F7B801` (Golden Yellow)
- Success: `#06D6A0` (Mint Green)

### Typography
- Display: Playfair Display (Editorial serif for headings)
- Body: DM Sans (Clean sans-serif for readability)

### Layout Approach
- CSS Grid for responsive job cards
- Flexbox for component layouts
- Mobile-first responsive design
- Smooth animations for enhanced UX

## 🔧 Technologies Used

- **React 18.3** - UI library
- **Vite 5.3** - Build tool and dev server
- **CSS3** - Styling with modern features (Grid, Flexbox, Custom Properties)
- **Google Fonts** - Custom typography

## ✨ Key Features Implementation

### Search Functionality
- Real-time filtering as user types
- Case-insensitive search
- Keyword highlighting in results

### Filtering System
- Multiple filter categories (Location, Job Type)
- Combinable filters for precise results
- Active state indicators

### Responsive Design
- Mobile: Single column layout
- Tablet: Two column grid
- Desktop: Three+ column grid
- Optimized touch targets for mobile

### Performance Optimizations
- `useMemo` for filtered results
- CSS animations over JavaScript
- Optimized re-renders with React best practices

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Assignment Requirements Met

✅ Display job cards with title, company, location, and type  
✅ Location filter (Remote/On-site)  
✅ Job type filter (Internship/Full-time)  
✅ Real-time search functionality  
✅ Responsive design (mobile-friendly)  
✅ **BONUS**: Alphabetical sorting  
✅ **BONUS**: Keyword highlighting  

## 🎓 Learning Outcomes

This project demonstrates:
- React state management with hooks
- Component-based architecture
- CSS Grid and Flexbox mastery
- Responsive design principles
- Modern JavaScript (ES6+)
- User experience best practices

## 📄 License

This project is created for educational purposes as part of the Cygnus frontend assignment.

## 👤 Author

Created with ❤️ for the Cygnus Frontend Assignment

---

**Note**: This is a frontend-only application using mock data. No backend is required.
