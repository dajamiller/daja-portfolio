# daja-portfolio

# Daja Miller — Software Engineering Portfolio

Welcome to my software engineering portfolio repository! I'm a Bay Area front-end and full-stack software engineer focused on building responsive, user-centered web applications with clean component architecture and thoughtful visual polish.

#### Contact me:
* **Email: dajamiller96@gmail.com**
* **LinkedIn: [in/dai-miller/](https://www.linkedin.com/in/dai-miller/)**

---

## ✨ Featured Project: Glam Hub

**Glam Hub** is a console-inspired, pastel glassmorphic dashboard built with **React**, **TypeScript**, and **Vite**. Designed for spatial browsing and customizable widget layouts, it organizes Top-5 beauty and skincare picks into interactive, resizable shelf widgets.

<img width="600" height="500" alt="Screenshot 2026-12-08 at 8 50 21 PM" src="https://github.com/user-attachments/assets/5cb61948-ccfa-42d7-97f1-d6053de176b9" />

### Key Features
* **Customizable Widget Grid (`1×1`, `3×1`, `5×1`):** Switch dynamically between compact single-tile widgets with internal carousel controls and expanded multi-card shelves.
  
  <img width="270" height="300" alt="Screenshot 2026-12-08 at 8 50 27 PM" src="https://github.com/user-attachments/assets/1b1ea97c-59f5-49c5-b782-5554a37cb6ba" />

  <img width="500" height="300" alt="Screenshot 2026-12-08 at 8 50 45 PM" src="https://github.com/user-attachments/assets/b9e000e2-bf9c-4387-979f-8dce1a9b9140" />

  <img width="950" height="300" alt="Screenshot 2026-12-08 at 8 50 59 PM" src="https://github.com/user-attachments/assets/0d77955f-1181-4962-8e05-c39483384733" />



* **2D Spatial Keyboard Navigation:** Glide smoothly across categories (`ArrowUp` / `ArrowDown`) and ranked items (`ArrowLeft` / `ArrowRight`) with synchronized hero spotlighting and automatic scroll centering.
* **Curated Top-5 Categories:** Covers 8 Makeup & Skincare subcategories (Mascara, Eyeshadow, Lipstick, Face Wash, Face Moisturizer, Body Wash, Body Lotion, and Face Serum) with live category filtering.
* **Procedural SVG Product Art (`productArt.ts`):** Generates unique, shade-matched vector product illustrations per item so visuals stay crisp at any resolution.

### Tech Stack
* **Frontend:** React, TypeScript, CSS3 (Grid, Flexbox, Backdrop-Filter Glassmorphism)
* **Build Tooling:** Vite

### Running Locally
```bash
cd glam-hub
npm install
npm run dev
