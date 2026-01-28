# Portfolio Website

Modern, minimal, and professional portfolio website built with React and Vite. Perfect for Web Developers, UI/UX Designers, and IT Students.

## ✨ Features

### 🎨 Design
- **Modern & Minimal**: Clean, professional design with elegant aesthetics
- **Dark Theme**: Beautiful dark navy color scheme (#0F172A)
- **Responsive**: Fully responsive design for all devices (Mobile, Tablet, Desktop)
- **Smooth Animations**: Scroll animations and hover effects throughout

### 🚀 Core Features
- ✅ **Sticky Navbar** with blur effect on scroll
- ✅ **Smooth Scroll** navigation
- ✅ **Active Menu Highlight** based on scroll position
- ✅ **Typing Animation** in Hero section
- ✅ **Download CV** button functionality
- ✅ **Project Showcase** with filter and modal preview
- ✅ **Contact Form** with validation
- ✅ **WhatsApp Integration** button
- ✅ **Back to Top** button
- ✅ **SEO Optimized** with meta tags
- ✅ **Fast Loading** optimized performance

### 📱 Sections
1. **Navbar** - Sticky navigation with smooth scroll
2. **Hero Section** - First impression with typing animation
3. **About Me** - Profile with description and info
4. **Skills** - Grid layout with hover effects
5. **Projects** - Filterable project showcase with modal
6. **Experience/Education** - Timeline layout
7. **Contact** - Form with validation and social links
8. **Footer** - Copyright and navigation links

## 🎨 Color Palette

| Element | Color |
|---------|-------|
| Background utama | `#0F172A` (Dark Navy) |
| Card / Section | `#111827` |
| Primary | `#3B82F6` (Blue) |
| Text utama | `#F9FAFB` |
| Text secondary | `#9CA3AF` |

## 🛠️ Tech Stack

- **React 19** - UI Library
- **Vite** - Build Tool
- **CSS3** - Styling with CSS Variables
- **JavaScript ES6+** - Modern JavaScript

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd website-portofolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 🔧 Configuration

### Personalize Your Portfolio

1. **Update Hero Section** (`src/components/Hero.jsx`):
   - Change name, role, and tagline
   - Update stats (programming languages, tools, experience)

2. **Update About Section** (`src/components/About.jsx`):
   - Add your profile photo (replace placeholder)
   - Update description and personal info
   - Update domisili, pendidikan, and fokus bidang

3. **Update Skills** (`src/components/Skills.jsx`):
   - Modify skill categories and items
   - Add/remove skills as needed

4. **Update Projects** (`src/components/Projects.jsx`):
   - Add your actual projects
   - Update thumbnails, descriptions, and tech stacks
   - Add project links and GitHub repositories

5. **Update Experience** (`src/components/Experience.jsx`):
   - Add your work experience and education
   - Update timeline items

6. **Update Contact** (`src/components/Contact.jsx`):
   - Update social media links
   - Update WhatsApp number
   - Configure email integration (EmailJS, Formspree, or your backend)

7. **Update Navbar** (`src/components/Navbar.jsx`):
   - Change logo/name if needed

8. **Add CV File**:
   - Place your CV PDF in `public/` folder
   - Update the download link in `Hero.jsx`

### Email Integration

The contact form currently uses a placeholder submission. To integrate with a real email service:

**Option 1: EmailJS**
```bash
npm install @emailjs/browser
```

**Option 2: Formspree**
- Sign up at [Formspree](https://formspree.io)
- Add your form endpoint to the contact form

**Option 3: Backend API**
- Create your own API endpoint
- Update the `handleSubmit` function in `Contact.jsx`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 968px
- Desktop: > 968px

## 🎯 SEO Optimization

The website includes:
- Meta description
- Meta keywords
- Proper HTML structure
- Semantic HTML elements
- Optimized images with lazy loading

## 🚀 Performance

- Lazy loading images
- Optimized CSS with variables
- Smooth scroll behavior
- Efficient React components
- Fast Vite build

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or suggestions, please open an issue or contact through the portfolio website.

---

Built with ❤️ using React & Vite
