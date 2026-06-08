# FOT Freshers' Night 22/23 - Scrollytelling Experience

A premium, cinematic scrollytelling website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🎬 Project Overview

This experience features 121 PNG frames extracted from a cinematic AI video, divided into three narrative chapters:

- **0-40 Frames**: Entrance
- **41-80 Frames**: Portal
- **81-120 Frames**: Stage Reveal

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Canvas Rendering**: Native HTML5 Canvas API

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main story container
│   └── globals.css          # Global styles
├── components/
│   └── scrollytelling/
│       ├── ScrollSequence.tsx # Canvas frame sequencer
│       └── TextOverlay.tsx    # Narrative text overlays
├── hooks/                   # Custom React hooks
└── utils/                   # Helper utilities

public/
└── frames/                  # 121 PNG frames (frame_0000.png - frame_0120.png)
```

## 🚀 Getting Started

<img width="1910" height="1058" alt="Screenshot 2026-05-30 033733" src="https://github.com/user-attachments/assets/56de5674-1df3-4c7c-999e-d3551eec19eb" />
<img width="1919" height="1079" alt="Screenshot 2026-05-30 033643" src="https://github.com/user-attachments/assets/cdef4bfb-1f81-402e-96a5-4859b8da0354" />



## 📺 Demonstration Video
[![YouTube](https://img.shields.io/badge/YouTube-%23FF0000.svg?style=for-the-badge&logo=YouTube&logoColor=white)](https://youtu.be/pGCv0tuY_V4?si=g_Zw_p8T40K4PUum)

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Frames

Place your 121 PNG frames in `public/frames/` following the naming convention:

- `frame_0000.png`
- `frame_0001.png`
- ...
- `frame_0120.png`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Architecture Highlights

### ScrollSequence Component

- **Sticky Canvas**: Full-screen fixed canvas that follows scroll
- **Efficient Preloading**: Loads frames off-thread using `Image.decode()`
- **Responsive**: Handles DPR (device pixel ratio) for Retina displays
- **Contain Fit**: CSS `object-fit: cover` mathematics applied to canvas

### TextOverlay Component

- **Framer Motion Sync**: Text fades in/out with scroll progress
- **Premium Animations**: Apple/Linear/Stripe-inspired transitions
- **4-Point Fade Curves**: Smooth entry and exit animations
- **Hardware Accelerated**: GPU-optimized transforms

## 📊 Performance Strategy

- **Memory Optimization**: Images stored in refs, not state
- **Debounced Resize**: Canvas only recalculates on resize events
- **RequestAnimationFrame**: Renders at monitor refresh rate
- **Image Decoding**: Offloads heavy work off main thread
- **CSS Hardware Acceleration**: `will-change` and transform3d for overlays

## 🔄 Scroll Mapping

- **0% - 33%**: FOT Freshers' Night (Entrance chapter)
- **33% - 66%**: The Journey Begins (Portal chapter)
- **66% - 100%**: Welcome to the Future (Stage Reveal chapter)

Text overlays respond to scroll progress with smooth transitions.

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 🎯 Performance Targets

- **FCP (First Contentful Paint)**: < 2s
- **Frame Rate**: 60 FPS during scroll
- **Memory**: ~ 50-80MB for 121 frames (PNG) / ~10-15MB (WebP/AVIF)
- **Mobile**: Optimized for 375px - 1920px viewport widths

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+

## 📝 License

All rights reserved. Faculty of Technology Freshers' Night 22/23.
