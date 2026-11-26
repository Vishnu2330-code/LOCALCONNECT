# LOCALCONNECT — Cinematic 3D City & GSAP Animation Architecture

## 1. 3D WebGL Implementation
- **Libraries:** Three.js, React Three Fiber (`@react-three/fiber`), React Three Drei (`@react-three/drei`).
- **Miniature City Scene (`MiniatureCityScene.jsx`):**
  - Stylized low-poly residential and commercial architecture with illuminated neon window planes.
  - Cutaway house model highlighting home services: AC unit, ceiling fan, circuit breaker switchboard, and copper water pipelines.
  - Motorcycle garage showcasing vehicle repair tools and chassis.
  - Dynamic animated service van traveling continuously along the road using `useFrame`.
  - OrbitControls constrained for smooth mouse rotation, zoom limits, and pitch bounds.
  - Day vs Night dynamic directional and point lighting.

## 2. Scroll Animation & GSAP Integration
- Pinned scroll stages synchronized with Lenis smooth scrolling.
- Horizontal scroll service carousel with keyboard navigation and touch swipe.
- Interactive 6-step booking demonstration timeline simulating live status changes.
- CSS and WebGL reduced-motion alternatives respecting `prefers-reduced-motion: reduce`.
