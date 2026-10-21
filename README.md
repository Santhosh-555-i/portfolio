# Santhosh Kumar S — Developer Portfolio Website

A modern, high-performance developer portfolio engineered for **Santhosh Kumar S** (Aspiring Software Developer • Full-Stack & AI/ML Projects • B.E. Electronics Engineering - VLSI Design Technology).

Designed with a sleek **Purple, White, and Obsidian Black** aesthetic, modern typography, glassmorphism UI cards, interactive micro-animations, and full mobile responsiveness.

---

## 🎨 Theme & Design Aesthetics
- **Theme Palette:** Deep obsidian blacks (`#06030c`, `#0a0515`), radiant neon purples & violets (`#a855f7`, `#8b5cf6`, `#c084fc`, `#d946ef`), and crisp high-contrast pure white typography (`#ffffff`).
- **Interactive Particle Constellation:** Ambient HTML5 Canvas with glowing purple nodes dynamically connected by constellation lines and responsive to cursor movement.
- **Glassmorphic UI Cards:** Custom frosted glass with subtle purple glow outlines and layered shadows.
- **Typography:** Display headings in *Syne*, body & UI in *Plus Jakarta Sans*, and terminal/code/metrics in *JetBrains Mono*.

---

## 🚀 Key Features & Sections

1. **Dynamic Navigation Bar:**
   - Sticky blur backdrop on scroll with active scroll spy indicator.
   - Quick links to About, Skills, Projects, Experience, Honors, and Contact.
   - Responsive mobile navigation drawer with animated hamburger toggle.
   - Direct button to open the **Resume & CV Modal**.

2. **Hero Section:**
   - Live availability badge (`Available for Software Engineering Roles`).
   - Dynamic typewriter role rotator (`AI/ML Face Recognition`, `Full-Stack Developer (Next.js + FastAPI)`, `PyTorch & 512-D FaceNet Embeddings`, `Concurrent Pipelines`).
   - Professional developer portrait avatar with neon purple rim lighting and tech backdrop.
   - Live interactive floating terminal widget simulating EventLens AI vector extraction.
   - Key metric counters: `8.36` CGPA, `512-D` FaceNet Vector Pipeline, `3+` Internships, `2nd` Rank in Cognicode 2K26.

3. **About Section:**
   - Highlights the unique hybrid background: Electronics Engineering (VLSI Design Technology) pivoting into Full-Stack Software Engineering and Applied AI.
   - College details: Sri Shakthi Institute of Engineering and Technology (Autonomous), Coimbatore, Reg No: `714024169037`.

4. **Interactive Skills Matrix:**
   - Filterable tabs: `All Domains`, `Languages & DSA`, `Web & Full-Stack`, `AI / ML & Vision`, `Tools & Cloud`, `VLSI & Hardware`.
   - Visual progress bars with smooth re-fill animations upon category selection.

5. **Featured Projects Showcase:**
   - **EventLens AI (Flagship Project):**
     - Selfie-based event photo discovery platform (Next.js, React, FastAPI, PyTorch, FaceNet InceptionResnetV1, Supabase, Docker).
     - **Live Interactive Demo:** Visitors can click `"Run Test Selfie Vector Match"` to experience a simulated 512-D vector extraction and cosine similarity matching calculation.
     - Direct link to GitHub repository: [github.com/Santhosh-555-i/final](https://github.com/Santhosh-555-i/final).
   - **SGPA / CGPA Calculator Web App (Major Project):**
     - Live student-facing web app with secure student login and grade history.
     - **Live Mini Calculator Widget:** Visitors can select subject grades and see instant calculated SGPA directly on the page!
   - **Health Buddy — AI Public Health Chatbot (Research Paper):**
     - Research paper presented at **ICIES 2025** International Conference (Little Flower College, Kerala & Global Conference Hub, Coimbatore).

6. **Experience & Timeline:**
   - Vertical glow-line timeline covering:
     - Embedded Systems Internship at **Manfree Technologies** (two cycles: Oct 2025 & Jan 2026).
     - VLSI Layout Design Internship at **Chip Crafts** (Sep 2025).
     - Industrial Training in Programming Paradigms (Java) at **Career Ladder** (Sep 2025).
   - Degree spotlight card: B.E. Electronics Engineering (VLSI Design) with **8.36 CGPA**.

7. **Certifications & Achievements Bento Grid:**
   - 🏆 **2nd Place Winner, "Cognicode"** — NEXUS 2K26, Government College of Technology (GCT), Coimbatore (Mar 2026).
   - 🎤 **Oral Paper Presentation** — ICIES 2025 International Conference (Sep 2025).
   - ⚡ **Hackathons:** Hack Nexus 2025 & NeuraNexus 2K25.
   - 📜 **Certifications:** Custom IC Design (Cadence EDA), Java Basic (HackerRank), C/C++/Python Data Science (Cogtis Tech), Intel FPGAs (Chip Crafts x SIET).

8. **Contact & Social Connect:**
   - One-click copy buttons for Email (`satosh2005th@gmail.com`) and Phone (`+91 82483 58668`) with instant toast popup feedback.
   - Direct links to GitHub ([github.com/Santhosh-555-i](https://github.com/Santhosh-555-i)) and LinkedIn ([linkedin.com/in/santhosh-kumar-a76796304](https://linkedin.com/in/santhosh-kumar-a76796304)).
   - Interactive contact form with client-side validation and animated success banner.

9. **Resume Modal & Print-Ready CV:**
   - Clean pop-up modal containing the formatted Curriculum Vitae matching the original resume.
   - Includes `"Print / Save PDF"` button with specialized `@media print` styles for 1-click printing or exporting to a clean, crisp PDF.

---

## 🛠️ Project Structure

```text
port/
├── index.html            # Semantic HTML5 structure with SEO & OG tags
├── styles.css            # Custom CSS system (Purple, White & Black theme)
├── main.js               # Interactive canvas, simulators, modals, & form logic
├── README.md             # Project documentation & deployment guide
└── assets/
    ├── avatar.jpg        # Professional developer portrait avatar
    ├── eventlens.jpg     # EventLens AI dashboard & 512-D vector preview
    ├── sgpa.jpg          # SGPA / CGPA academic portal preview
    └── healthbuddy.jpg   # Health Buddy AI healthcare chatbot preview
```

---

## 💻 How to Run Locally

### Option 1: Any Web Browser
Simply double-click or open `index.html` in Chrome, Edge, Brave, or Firefox.

### Option 2: Using Python HTTP Server
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your browser.

### Option 3: Using VS Code Live Server
Right-click `index.html` and select **"Open with Live Server"**.

---

## 🌐 Free 1-Click Deployment Options

### Deploy to GitHub Pages:
1. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   ```
2. Push to your GitHub repository:
   ```bash
   git remote add origin https://github.com/Santhosh-555-i/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Go to **Settings > Pages** in your repo, choose the `main` branch, and save.

### Deploy to Vercel:
Run `npx vercel` in this folder or link the repo directly on [vercel.com](https://vercel.com).
