<div align="center">
  <img src="images/logo.png" alt="LullabyWin Logo" width="120" />
  <h1>LullabyWin</h1>
  <h3>Static web hub for the Lullaby native Windows desktop application suite</h3>
  <p><strong>Centralizes fast, native, offline-first Windows utilities with zero ads and zero telemetry.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-237db8" alt="Tech Stack" />
    <img src="https://img.shields.io/badge/Platform-Static%20Web-333333" alt="Platform" />
    <img src="https://img.shields.io/badge/Architecture-Zero%20Build-52524c" alt="Architecture" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Offline-161614" alt="Privacy" />
  </p>
</div>

---

## Introduction

LullabyWin is a lightweight static web portal designed to present and centralize the suite of native Windows 10/11 utilities maintained under the Lullaby brand: Ardoise, Fader, Markdown Viewer, Metric, Noted, Ping, Platine, and Viewer (all v2.4.2). It addresses the need for a fast, self-contained catalog free from external trackers, frameworks, and runtime overhead. The site is intended for Windows users seeking lightweight, native C++20 daily tools without advertisements or telemetry.

## Overview

The portal is built as a single-page application in pure HTML5, CSS3, and Vanilla ES2020 JavaScript, featuring integrated modal dialogs for legal notice and privacy policy. Users can browse all eight applications, download the Windows installers, open an accessible technical specification dialog for each app, toggle light and dark themes with dedicated PNG icons, and switch between French and English with local persistence.

## Features

### Application Catalog
- Presents all eight v2.4.2 native Windows apps (Ardoise, Fader, Markdown Viewer, Metric, Noted, Ping, Platine, and Viewer).
- Provides a dedicated green download button for each Windows installer.
- Displays detailed technical sheets inside a native HTML dialog element populated safely via textContent.

### Interface and Accessibility
- Provides light and dark themes toggled via clair.png and sombre.png icons with automatic system preference detection.
- Includes a bilingual French and English language selector persisted locally.
- Implements keyboard navigation, skip links, semantic landmarks, and WCAG AA contrast ratios.
- Adapts fluidly across mobile, tablet, and desktop viewports without fixed outer max-width constraints.

### Security and SEO
- Enforces a strict Content Security Policy and referrer policy in the HTML document.
- Includes Open Graph tags, Twitter Card metadata, Schema.org JSON-LD, robots.txt, sitemap.xml, and site.webmanifest.
- Operates with zero third-party scripts, zero cookies, and zero external network requests.

## User Interface

The layout favors a sober editorial hierarchy built on neutral stone tones and a single steel blue accent color (`#237db8`). Typography relies exclusively on native system fonts for immediate rendering and zero layout shift. Transitions are restricted to transform and opacity within 150 ms and are fully disabled when prefers-reduced-motion is active.

## Author

**Johanes-mg**

## License

All rights reserved to Lullaby.

<div align="center">
  <p><strong>LullabyWin: Native Windows essentials without ads or telemetry.</strong></p>
  <p><em>Pure HTML5, CSS3, and Vanilla JavaScript engineered for zero-overhead static delivery.</em></p>
</div>
