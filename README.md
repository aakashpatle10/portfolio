# Portfolio - Aakash Kumar Patle

## Production-Ready MERN Fresher Portfolio

A modern, multi-page portfolio website built with React.js and Tailwind CSS, showcasing real projects, skills, and professional experience.

---

## 🎯 Project Overview

**Developer**: Aakash Kumar Patle  
**Role**: Full Stack Web Developer (MERN)  
**Experience**: Fresher with internship & real projects  
**Tech Stack**: React.js + Tailwind CSS + Framer Motion + React Router

---

## ✨ Features

### Multi-Page Architecture ✅
- **NOT** a single-page portfolio
- Proper React Router implementation
- 6 dedicated pages: Home, About, Skills, Projects, Experience, Contact
- Clean URL navigation with active route indicators

### Dark Aesthetic Design ✅
- Premium dark theme with cyan accent color
- Smooth scroll-triggered animations
- Subtle hover effects and micro-animations
- Custom scrollbar styling
- Gradient backgrounds and effects

### Responsive Design ✅
- Mobile-first approach
- Touch-friendly navigation
- Accessible hamburger menu with slide animation
- Optimized for tablet and desktop
- No layout shifts or overflow bugs

### Production-Ready Code ✅
- Clean folder structure
- Reusable components
- Centralized data management
- React functional components only
- Tailwind utility-first approach
- Minimal dependencies

---

## 📁 Project Structure

```
fronn/
├── public/
│   ├── acadify.png          # Project 1 preview image
│   └── ecolux.png           # Project 2 preview image
├── src/
│   ├── components/
│   │   └── Navbar.jsx       # Fixed navbar with mobile menu
│   ├── data/
│   │   └── portfolioData.js # Centralized data (profile, projects, skills, experience)
│   ├── pages/
│   │   ├── Home.jsx         # Hero section with CTA
│   │   ├── About.jsx        # Professional about section
│   │   ├── Skill.jsx        # Skills with icons & categories
│   │   ├── Project.jsx      # Project cards with live links
│   │   ├── Experience.jsx   # Timeline-style experience
│   │   └── Contact.jsx      # Contact form & social links
│   ├── App.jsx              # Main app with router
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind + custom styles
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
   ```bash
   cd c:\Users\aakas\OneDrive\Desktop\port\fronn
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

---

## 📄 Pages Overview

### 🏠 Home (`/`)
- Hero section with gradient background
- Name and role with animated reveal
- Professional tagline
- CTA buttons: "View Projects" & "Contact Me"
- Animated scroll indicator

### 👨‍💻 About (`/about`)
- Fresher-appropriate professional bio
- Key highlights grid (6 competencies)
- Staggered reveal animations
- Focus on MERN stack, clean code, and learning mindset

### 🛠 Skills (`/skills`)
- **4 Categories**: Languages, Frontend, Backend, Tools
- **Icon-based display** using react-icons/si
- Hover animations on each skill card
- Category-wise grouping with visual separation

#### Skills List:
- **Languages**: C, JavaScript
- **Frontend**: HTML5, CSS3, Tailwind CSS, React.js, Next.js, React Query
- **Backend**: Node.js, Express.js, REST APIs, MongoDB
- **Tools**: Git, GitHub, Figma, Postman

### 📦 Projects (`/projects`)

#### Project 1: Acadify
- **Preview Image**: `/acadify.png` (clickable)
- **Tech**: MongoDB, Express.js, React.js, Tailwind CSS
- **Live**: https://acadify-frontend.vercel.app/
- **Highlights**:
  - Automated attendance with dynamic QR codes
  - Smart scheduling with AI task suggestions
  - Real-time dashboards for teachers/admins

#### Project 2: Ecoluxe
- **Preview Image**: `/ecolux.png` (clickable)
- **Tech**: React.js, Node.js, Express.js, Tailwind CSS
- **Live**: https://ecolux-three.vercel.app/
- **Highlights**:
  - Complete salon website
  - Booking and service management
  - Clean, responsive UI

### 🧑‍💼 Experience (`/experience`)

#### 1. Full Stack Web Developer Intern - Sheryians Pvt. Ltd.
**Duration**: Sep 2025 – Dec 2025
- Developed REST APIs and backend CRUD logic
- Built responsive frontend with Next.js and Tailwind
- Integrated frontend/backend for dynamic data flow
- Used Git workflows and clean code practices
- Leveraged AI tools for debugging

#### 2. Web Developer Intern - Oasis Info-byte
**Duration**: Nov 2024 – Dec 2024
- Built responsive Tribute page
- Developed Calculator, To-Do app, Login system
- Strengthened JavaScript and DOM fundamentals

### 📬 Contact (`/contact`)
- Contact form (frontend only, demo)
- Email display with icon
- Social links:
  - GitHub: https://github.com/aakashpatle10
  - LinkedIn: https://www.linkedin.com/in/aakash-kumar-patle-5b2970298
  - Email: aakashpatle1009@gmail.com
- Hover animations on social cards

---

## 🎨 Design System

### Colors
- **Primary (Accent)**: `#06b6d4` (Cyan)
- **Background**: `#0a0a0a` (Dark)
- **Card Background**: `#111111`
- **Hover Background**: `#1a1a1a`
- **Text**: White, Gray-300, Gray-400

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Animations
- Framer Motion for page/component animations
- Staggered children animations
- Hover scale and glow effects
- Smooth scroll indicator
- Gradient background pulse

---

## 🔧 Technologies Used

### Core
- **React 19.1.1** - UI library
- **React Router DOM 7.8.2** - Routing
- **Vite 7.1.5** - Build tool

### Styling
- **Tailwind CSS 3.x** - Utility-first CSS
- **Framer Motion 12.x** - Animations

### Icons
- **React Icons 5.5.0** - Simple Icons + Hero Icons

### Development
- **ESLint** - Code linting
- **PostCSS** - CSS processing

---

## 📱 Responsiveness

### Breakpoints (Tailwind defaults)
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Hamburger menu with slide animation
- Touch-friendly tap targets
- Stacked layouts
- Optimized font sizes
- No horizontal scroll

---

## ✅ Testing Checklist

### Navigation
- [ ] Navbar displays on all pages
- [ ] Active route is highlighted
- [ ] Mobile menu opens/closes smoothly
- [ ] All navigation links work correctly
- [ ] Scroll state changes navbar background

### Pages
- [ ] Home page loads with hero section
- [ ] About page shows full bio and highlights
- [ ] Skills page displays all 4 categories with icons
- [ ] Projects page shows both project cards with images
- [ ] Experience page displays timeline layout
- [ ] Contact page shows form and social links

### Projects
- [ ] Acadify image (`/acadify.png`) displays correctly
- [ ] Ecoluxe image (`/ecolux.png`) displays correctly
- [ ] Clicking project image opens live link in new tab
- [ ] "View Live Project" button works
- [ ] Tech stack tags display correctly
- [ ] Highlights list is visible

### Responsiveness
- [ ] Mobile menu works on < 768px
- [ ] All pages are readable on mobile
- [ ] No horizontal scroll
- [ ] Touch targets are accessible
- [ ] Desktop layout utilizes full width

### Animations
- [ ] Page transitions are smooth
- [ ] Scroll indicator animates on Home
- [ ] Skill cards animate on hover
- [ ] Project cards have lift effect
- [ ] Staggered animations work on About/Experience

### Performance
- [ ] No console errors
- [ ] Images load correctly
- [ ] Smooth 60fps animations
- [ ] Fast initial page load

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy Platforms (Recommended)
- **Vercel** (Recommended for React + Vite)
- **Netlify**
- **GitHub Pages**
- **Railway**

### Vercel Deployment (Quick)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Done!

---

## 📝 Content Sources

All content is defined in `src/data/portfolioData.js`:
- Profile information
- Projects details
- Experience timeline
- Skills list

To update content, edit this single file.

---

## 🎯 Key Differentiators

### What Makes This Portfolio Stand Out

1. **Multi-Page Architecture** - Professional structure, not a basic single-page site
2. **Real Projects** - Actual deployed projects with live links
3. **Honest Positioning** - Fresher-level content without fake seniority
4. **Clean Code** - Production-ready, maintainable codebase
5. **Premium Design** - Dark aesthetic with smooth animations
6. **Recruiter-Friendly** - Easy to navigate, clear information hierarchy

---

## 📞 Contact Information

- **Email**: aakashpatle1009@gmail.com
- **GitHub**: https://github.com/aakashpatle10
- **LinkedIn**: https://www.linkedin.com/in/aakash-kumar-patle-5b2970298

---

## 📄 License

Personal portfolio project © 2026 Aakash Kumar Patle

---

## 🙏 Acknowledgments

- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **React Icons** for the icon library
- **Vite** for blazing fast development experience

---

**Built with ❤️ by Aakash Kumar Patle**
