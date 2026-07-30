# miniFIFA Score Display UI (NOT VibeCoded)

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-Animation-88CE02?logo=greensock&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success)
![Status](https://img.shields.io/badge/Status-Completed-success)
![Not AI Generated](https://img.shields.io/badge/AI%20Generated-No-red)
![License](https://img.shields.io/badge/License-MIT-blue)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit-00C853?style=for-the-badge&logo=vercel&logoColor=white)](https://mini-fifa.vercel.app/)


A responsive, currently frontend-only FIFA-inspired score display interface built with **Next.js**, **Tailwind CSS**, and **GSAP**.

This project recreates a dashboard concept **inspired by a design discovered on Dribbble**. Rather than copying the design directly, I rebuilt the interface from scratch by first planning the entire layout in Figma, sourcing my own assets, and implementing every component manually.

> [!NOTE]  
> Visit Website to See my Animations [mini-fifa.vercel.app](https://mini-fifa.vercel.app/) Website is LIVE.

## [Preview (Inspiration from Dribble)](https://dribbble.com/shots/26877580-FIFA-World-Cup-2026-Stats-Analytics-Hub[)
- [Inspo Link](https://dribbble.com/shots/26877580-FIFA-World-Cup-2026-Stats-Analytics-Hub)
<img width="1600" height="1200" alt="image" src="https://github.com/user-attachments/assets/b149deb2-c18b-47ae-9b0a-3b72958b31a5" />

## Preview (Below What i reCreated "No VibeCoding")
<img width="946" height="422" alt="image" src="https://github.com/user-attachments/assets/c913ae41-fdd6-496b-8065-e38a4680bacd" />

## MockUp With My Design
<img width="1536" height="1024" alt="ChatGPT Image Jul 24, 2026, 03_05_02 AM" src="https://github.com/user-attachments/assets/1b3067fb-2876-449e-ba6d-399a3a3206d2" />

---

## Tablet Screen Size Preview (Completly Responsive)
- No Layout Breakdowns or Crashes
<img width="1920" height="2929" alt="miniFIFA-World-Cup-2026-AI-Dashboard-1784843726261" src="https://github.com/user-attachments/assets/ce1facf3-46e3-40b3-b09d-a899b5007405" />


> [!TIP]  
> Visit Website to Mobile View. It's Even Crazier. [mini-fifa.vercel.app](https://mini-fifa.vercel.app/) Website is LIVE.

---

## Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React Icons**
- **GSAP** (Intro overlay animations)

---

## Features

- Responsive dashboard layout
- Intro overlay animation
- Hero image carousel
- Live match statistics panel
- Group standings section
- Sidebar navigation
- Animated UI cards
- Fully componentized architecture
- Optimized images using Next.js `Image`

---

# Design Process

The project was developed by following a structured UI workflow instead of coding directly.

### 1. Inspiration

The overall visual direction was inspired by a football dashboard concept found on **Dribbble**.

The inspiration served only as a visual reference for layout and styling.

### 2. Layout Planning

Before writing any code, I recreated the entire layout in **Figma** to understand spacing, hierarchy, and responsive behavior.

My primary design canvas was:

- **Width:** 1440px
- **Height:** 840px

This allowed me to map every section before implementation.

### 3. Asset Collection

Instead of using assets from the original concept, I sourced my own resources from publicly available references, including:

- FIFA website
- Google Images
- Other royalty-free web resources

### 4. Development

After planning the layout, the entire interface was built from scratch using:

- Next.js
- Tailwind CSS
- React Components
- GSAP animations

Every section was recreated component by component.

---

## Project Structure

```
app/
├── components/
│   ├── Hero
│   ├── LeftSidebar
│   ├── LiveMatchStats
│   ├── GroupStanding
│   ├── IntroOverlay
│   └── ui/
├── public/
└── app/page.tsx
```

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/piyushpatelcodes/miniFifa.git
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## Notes

This project is intended for learning, UI recreation, and frontend practice.

No backend functionality or live match APIs are included yet.

---

## Credits

- Layout inspiration: Dribbble
- Assets: FIFA website and publicly available web resources
- Built entirely in Next.js and Tailwind CSS
