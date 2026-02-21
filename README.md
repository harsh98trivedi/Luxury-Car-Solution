# LuxuryCarSolution - Premium Chauffeur Platform

![LuxuryCarSolution Preview](assets/meta.png)

This document outlines the technical architecture, design system, and project specification for **LuxuryCarSolution**, a high-end ground transportation platform.

---

## 💎 Project Overview

**LuxuryCarSolution** is designed to provide an immersive, premium user experience that mirrors the luxury of the chauffeur services it represents. The platform utilizes modern web technologies, sophisticated animations, and a refined "Light Luxury" aesthetic.

### 🎨 Design System
- **Color Palette**: 
  - `Obsidian Black (#0B0B0B)`: Deep grounding for backgrounds.
  - `Gold Accent (#B08D45 / #C6A45C)`: Used for luxury highlights and calls to action.
  - `Pure White (#FFFFFF)`: High-contrast typography and clean spacing.
- **Typography**: 
  - **Headings**: `Outfit` (Modern, geometric, and luxurious).
  - **Body**: `Manrope` (Sleek, highly readable, and professional).
  - **Accent**: `Bebas Neue` (Bold, impactful verticality).
  - **Decorative**: `Playfair Display` (Classic serif elegance for quotes and serifs).
- **Aesthetics**: Glassmorphism effects, subtle gold gradients, high-definition parallax imagery, and custom luxury scrollbars.

---

## 🚀 Frameworks & Libraries

The following technologies and libraries power the immersive experience of **LuxuryCarSolution**:

| Library | Purpose | Source |
| :--- | :--- | :--- |
| **GSAP** | Core animation engine for entrance reveals and timelines. | [CDNJS](https://cdnjs.com/libraries/gsap) |
| **ScrollTrigger** | Scroll-based parallax and element reveal animations. | [CDNJS](https://cdnjs.com/libraries/gsap) |
| **Shery.js** | Immersive mouse follower and magnetic UI interactions. | [Unpkg](https://unpkg.com/browse/sheryjs/) |
| **Swiper.js** | Modern, touch-responsive carousels for client stories. | [JsDelivr](https://www.jsdelivr.com/package/npm/swiper) |
| **Three.js** | WebGL engine for advanced background visual processing. | [CDNJS](https://cdnjs.com/libraries/three.js) |
| **ControlKit** | Internal UI controls for experimental visual effects. | [Unpkg](https://unpkg.com/browse/controlkit/) |

### 🛠️ Core Tech Stack
- **Languages**: Semantic HTML5, Vanilla CSS3 (Custom Variables), ES6+ JavaScript.
- **Methodology**: Pattern-First CSS architecture.
- **Performance**: Component injection via JS Fetch API.

---

## ✨ Key Features & Components

- **Intelligent Preloader**: A minimalist progress bar that transitions into a GSAP "curtain-up" reveal, ensuring a smooth first impression (fully responsive and aligned).
- **Dynamic Component System**: Uses a JS `fetch` injection pattern to maintain global `header.html` and `footer.html` consistency.
- **Interactive Fleet Collection**: A dynamic list that utilizes GSAP to reveal car images that follow the cursor on hover.
- **Mobile optimization**: 
  - Native `svh` units to prevent mobile browser toolbar clipping.
  - Context-aware UI that disables heavy cursor effects on touch devices.
  - Dedicated landscape media queries for persistent "above-the-fold" CTAs.
- **SEO & Performance**: Optimized meta tags, semantic hierarchy, and lazy-loading for heavy visual assets.

---

## 📂 Project Structure

```text
/LuxuryCarSolution
├── index.html          # Homepage Brand Experience
├── about.html          # Mission & Hospitality Story
├── fleet.html          # Detailed Collection Showcase
├── services.html       # Bespoke Service Tiers
├── corporate.html      # Business Solutions
├── book.html           # Instant Reservation System
├── quote.html          # Custom Itinerary Requests
├── assets/
│   ├── css/style.css   # Master Pattern-First Stylesheet
│   ├── js/script.js    # Animation & Application Logic
│   ├── components/     # Reusable HTML Modules
│   └── meta.png        # Brand Preview Image
└── data/fleet.json     # Dynamic Fleet Configuration
```

---

*Developed by [Harsh Trivedi](https://harsh98trivedi.github.io)*
