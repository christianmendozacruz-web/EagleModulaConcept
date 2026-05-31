---
name: web-builder
description: Automates and guides the building of premium, responsive, and modern web applications using vanilla HTML, JavaScript, and CSS with stunning design systems and fluid micro-animations.
---

# Web Builder Skill

This skill guides the design, implementation, and optimization of highly aesthetic and interactive web interfaces using modern frontend web development best practices.

## Core Concepts

1. **Vanilla-First Design System**: Rely on high-quality vanilla HTML, JavaScript, and custom CSS properties rather than bulky CSS frameworks. Define colors, typography, sizing, and spacing as root CSS variables.
2. **Premium Visuals**: Build interfaces that feel premium, utilizing tailored HSL palettes, subtle gradients, soft drop shadows, glassmorphism (`backdrop-filter`), and professional fonts (e.g., Inter, Outfit, or Playfair Display).
3. **Interactive & Responsive**: Ensure layouts are fully responsive (using CSS Grid, Flexbox, and Container Queries) and alive with micro-interactions, smooth transition curves, and hover-triggered animations.
4. **SEO & Semantics**: Follow standard SEO best practices by using semantic HTML tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), appropriate header hierarchy (single `<h1>` per page), and descriptive metadata.

---

## Workflow Patterns

### 1. Planning and Workspace Setup
Before writing code, establish the visual theme and structure:
- **Fonts**: Choose high-quality fonts via Google Fonts.
- **Colors**: Set up a curated HSL color palette (Primary, Secondary, Accent, Background, Surface, Border, Text).
- **Directory Layout**: Use standard organization:
  - `index.html` (main structure)
  - `styles/` for CSS files (`index.css`, `components/`)
  - `js/` for client-side scripts
  - `assets/` for generated visual assets or images

### 2. Crafting the CSS Foundation (`styles/index.css`)
Initialize a robust CSS reset, define key variables, and set up helper classes:
```css
/* Color & Theme Variables */
:root {
  --primary: hsl(250, 84%, 54%);
  --primary-hover: hsl(250, 84%, 48%);
  --background: hsl(220, 15%, 8%);
  --surface: hsl(220, 15%, 13%);
  --text: hsl(220, 10%, 95%);
  --text-muted: hsl(220, 10%, 65%);
  --border: hsl(220, 15%, 20%);
  --radius-sm: 8px;
  --radius-md: 16px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 3. Implementing Premium UI Components
Design key reusable items with interactive hover states and micro-animations:
- **Buttons**: Include active, hover, and focus-visible outlines.
- **Cards**: Add subtle scale transitions (`transform: translateY(-4px)`) and active shadows on hover.
- **Modals/Dialogs**: Utilize the native `<dialog>` element for robust accessibility and styling.
- **Glassmorphism Elements**: Apply `backdrop-filter: blur(12px)` with semi-transparent borders for high-end UI panels.

### 4. Interactive JavaScript
Enhance static pages with dynamic logic:
- Modular script structure using ES6 modules.
- Event listeners initialized on `DOMContentLoaded`.
- Smooth page transitions and state management.

### 5. SEO & Validation Checklist
- Ensure unique IDs on interactive components.
- Include `<title>` and `<meta name="description">` in the `<head>`.
- Run accessibility audits using Chrome DevTools/Lighthouse.
