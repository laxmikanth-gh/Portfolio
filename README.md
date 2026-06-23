# Premium ML/AI Portfolio – DANAM LAXMIKANTH

A high-performance, responsive, and visually stunning portfolio website built using **React, Vanilla Three.js (WebGL), Framer Motion, and Vite**. Designed specifically to convey data science precision, machine learning expertise, and software engineering professionalism.

🚀 **Live Preview:** [Your Hosted URL](https://github.com/laxmikanth-gh)

---

## 🛠️ Technology Stack

*   **Core Framework:** [React 19](https://react.dev/)
*   **3D WebGL Engine:** [Three.js](https://threejs.org/) (Vanilla WebGL renders embedded inside React lifecycle hooks for 100% version compatibility and 60fps performance)
*   **2D Motion & Transitions:** [Framer Motion](https://www.framer.com/motion/)
*   **Styling:** Vanilla CSS & CSS Glassmorphism Panels
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Build Bundler:** [Vite](https://vite.dev/)

---

## ✨ Features & Architecture

*   **Interactive 3D WebGL Background:** A dynamic particle network constellation rendered on a Three.js canvas. The nodes drift naturally, bounce off viewport boundaries, and react dynamically to mouse position (gravitational cursor attraction). Automatically reduces particle density on mobile to preserve GPU execution speed.
*   **3D Interactive Skill Tag Cloud:** Projects skill labels (Python, SQL, TensorFlow, XGBoost, Power BI, OpenCV, YOLOv5, etc.) in a golden spiral sphere configuration mapped to a rotating Three.js wireframe globe. Mouse drag/move changes rotation speed and direction vectors.
*   **3D Matrix Card Tilts:** GPU-accelerated card rotation on project mouse hover. Computes card-relative cursor coordinates to apply immediate rotateX and rotateY transformations.
*   **Timeline Scroll Reveals:** Staggered milestones (DRDO traineeship, Cognifyz internship, B.Tech CSE Data Science details) sliding into view from alternate directions using Framer Motion scroll indicators.
*   **Accessibility (WCAG 2.1 AA Compliant):** Toggles a floating accessibility button to disable/enable heavy 3D WebGL background animations. Respects system `prefers-reduced-motion` settings.
*   **Resume Link integration:** Integrates a secure View Resume preview button pointing to the pdf document with active hyperlinks.

---

## 📂 Project Structure

```text
├── public/
│   ├── Laxmikanth_Resume.pdf  # PDF Resume
│   └── profile.jpg            # Headshot photo
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CanvasBackground.jsx # 3D Particle background
│   │   ├── Navbar.jsx           # Scroll-progress sticky navbar
│   │   ├── Hero.jsx             # Intro, stats, and profile visual
│   │   ├── About.jsx            # Background bio & domains list
│   │   ├── Projects.jsx         # Staggered 3D tilt cards & details modal
│   │   ├── Skills.jsx           # Dropdowns & animated progress bars
│   │   ├── Skills3D.jsx         # 3D Tag Sphere math & canvas
│   │   ├── Timeline.jsx         # Chronological milestones
│   │   ├── Certifications.jsx   # Credentials grid
│   │   ├── Contact.jsx          # Validation form & socials
│   │   └── Footer.jsx           # Copyright
│   ├── App.jsx                  # State manager and assembly
│   ├── App.css                  # Modular styling overrides
│   ├── index.css                # Global tokens, blueprint grid, & aurora mesh glows
│   └── main.jsx                 # React entry mount
├── index.html                   # SEO preconnects, headers, and meta tags
└── vite.config.js               # Bundler rules
```

---

## ⚙️ Local Development Setup

To run this project locally, ensure you have [Node.js](https://nodejs.org/) installed, and run the following terminal instructions:

```bash
# 1. Clone the repository
git clone https://github.com/laxmikanth-gh/your-portfolio-repo.git

# 2. Navigate to the project directory
cd your-portfolio-repo

# 3. Install NPM dependencies
npm install

# 4. Boot up local development server (Hot-Module-Reloading active)
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## 📦 Production Deployment

To compile optimized assets (HTML, CSS, and JS chunks) for hosting providers (e.g. Vercel, Netlify, GitHub Pages):

```bash
# 1. Compile production build
npm run build

# 2. Preview production build locally
npm run preview
```

The compiled assets will be outputted to the `dist/` directory, ready to be deployed instantly.
