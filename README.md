# Cinematic Developer Portfolio 🚀

A modern, highly interactive, and cinematic personal portfolio built with React, Vite, Framer Motion, and GSAP. This portfolio is designed to stand out with a dark theme, fluid scroll-linked animations, and glassmorphism elements.

**[Live Preview](https://surendrag.netlify.app/)**

## ✨ Features

- **Cinematic Hero Section**: Features a full-screen background video with smooth GSAP entrance animations for the navigation and typography.
- **Scroll-linked Animations**: Uses Framer Motion to create immersive, overlapping, and scaling project cards as the user scrolls down the page.
- **Responsive Layout**: Fluid typography with CSS `clamp()`, flexible grids, and mobile-friendly navigation.
- **Modern UI Aesthetics**: Dark theme, glassmorphism elements, neon glowing accents, and custom-styled scrollbars.
- **Integrated Contact Section**: A clean 4-column interactive contact grid with hover physics linking to Email, WhatsApp, LinkedIn, and GitHub.

## 🛠️ Tech Stack

## ✨ Features

- **Cinematic Hero Section**: Features a full-screen background video with smooth GSAP entrance animations for the navigation and typography.
- **Scroll-linked Animations**: Uses Framer Motion to create immersive, overlapping, and scaling project cards as the user scrolls down the page.
- **Responsive Layout**: Fluid typography with CSS `clamp()`, flexible grids, and mobile-friendly navigation.
- **Modern UI Aesthetics**: Dark theme, glassmorphism elements, neon glowing accents, and custom-styled scrollbars.
- **Integrated Contact Section**: A clean 4-column interactive contact grid with hover physics linking to Email, WhatsApp, LinkedIn, and GitHub.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Animations**:
  - [Framer Motion](https://www.framer.com/motion/) (For scroll-triggered stacking cards & fade-ins)
  - [GSAP](https://gsap.com/) (For initial page-load entrance timeline)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Custom CSS (No external CSS frameworks needed, providing total control over the DOM and styles)

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI Sections
│   ├── About.jsx        # About me & Skills section
│   ├── Contact.jsx      # Social links & Footer
│   ├── FadeIn.jsx       # Reusable Framer Motion wrapper
│   ├── Hero.jsx         # Video background & GSAP entrance
│   ├── Projects.jsx     # Framer Motion sticky project cards
│   ├── Services.jsx     # Provided services with hover underlines
│   └── *.css            # Component-specific styles
├── App.jsx              # Main assembly & layout
├── index.css            # Global theme variables & resets
└── main.jsx             # React DOM entry point
```

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Ensure you have Node.js installed on your machine.
- [Node.js](https://nodejs.org/) (v16 or higher recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GobbarakalluSurendra/3D-Portfolio.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd 3D-Portfolio
   ```

3. **Install the dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the portfolio.

## 🚢 Deployment

This project is optimized and ready to be deployed to platforms like Vercel, Netlify, or GitHub Pages.

To create a production build manually:
```bash
npm run build
```
This will generate a `dist/` folder containing the optimized static files.

## 🤝 Contact

**Gobbarakallu Surendra**
- Email: [sgobbarakallu@gmail.com](mailto:sgobbarakallu@gmail.com)
- LinkedIn: [in/gobbarakallu-surendra](https://www.linkedin.com/in/gobbarakallu-surendra-5264b3252/)
- GitHub: [@GobbarakalluSurendra](https://github.com/GobbarakalluSurendra)

---

*Designed and built in India* 🇮🇳
