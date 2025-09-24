# SVM Dharwad PU Science College Website

A modern, responsive website for SVM Dharwad PU Science College built with React + Vite, featuring smooth animations and optimized performance.

![SVM Dharwad PU Science College](https://img.shields.io/badge/Built%20with-React%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=white)

## 🎯 Overview

This website showcases SVM Dharwad PU Science College, located at 77/2, NH48, NH Service Road, Singanahalli, Garag Hobli, Dharwad, Karnataka 580011. The site is designed to provide comprehensive information about the college's academic programs, facilities, and admission process.

## ✨ Features

- **Modern Design**: Clean, professional layout inspired by contemporary educational websites
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions  
- **Responsive Layout**: Optimized for all devices - desktop, tablet, and mobile
- **Fast Performance**: Built with Vite for lightning-fast development and optimized builds
- **SEO Friendly**: Semantic HTML structure for better search engine visibility
- **Accessibility**: WCAG compliant with proper focus management and screen reader support

## 🏗️ Architecture

### Sections
1. **Header & Navigation**: Fixed navigation with contact information and mobile menu
2. **Hero Section**: Compelling introduction with key statistics and call-to-actions
3. **About Section**: College mission, vision, values, and principal's message
4. **Programs Section**: Detailed information about PCMB, PCM, and CBM courses
5. **Facilities Section**: Showcase of laboratories, library, sports, and other amenities
6. **Contact Section**: Contact form, location details, and campus map
7. **Footer**: Quick links, social media, and additional information

### Technology Stack
- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Font**: Inter (Google Fonts)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd svm-college
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px  
- **Mobile**: Below 768px

All components are fully responsive and tested across different screen sizes.

## 🎨 Design System

### Colors
- **Primary**: #2563eb (Blue)
- **Secondary**: #10b981 (Green)
- **Accent**: #f59e0b (Amber)
- **Text Dark**: #1f2937
- **Text Light**: #6b7280
- **Background**: #ffffff / #f9fafb

### Typography
- **Font Family**: Inter
- **Weights**: 300, 400, 500, 600, 700, 800
- **Scale**: Responsive typography using clamp()

### Animations
- **Duration**: 0.3s - 0.8s
- **Easing**: Smooth transitions with custom curves
- **Hover Effects**: Scale, translate, and color transitions
- **Scroll Animations**: Triggered on viewport intersection

## 📧 Contact Information

**SVM Dharwad PU Science College**
- **Address**: 77/2, NH48, NH Service Road, Singanahalli, Garag Hobli, Dharwad, Karnataka 580011
- **Phone**: +91 836 123 4567, +91 836 765 4321  
- **Email**: info@svmdharwad.edu.in, admissions@svmdharwad.edu.in

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from modern educational websites
- Framer Motion for smooth animations
- Lucide React for beautiful icons
- Inter font family for excellent typography

---

**Built with ❤️ for SVM Dharwad PU Science College**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
