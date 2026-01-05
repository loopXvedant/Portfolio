# Design Guidelines: Offensive Security Portfolio

## Background Architecture (Critical Foundation)

**Multi-Layer System:**
- Base layer: Charcoal/deep gray (#1a1a1a - #252525), never pure black
- Animated technical layer: Canvas/WebGL with geometric grids, network patterns, or data-flow visualizations
- Subtle noise texture overlay for depth
- Background persists across ALL sections during scroll

**Visibility Requirements:**
- Background must be clearly visible at normal screen brightness
- Content sections use transparent or semi-transparent containers (backdrop-blur-sm with dark overlay at 60-80% opacity)
- Never use opaque backgrounds that completely block the animated layer
- Background should be present and visible behind all content

**Animation Specifications:**
- Slow, continuous motion only—no fast movements or jumps
- Optional subtle parallax (background moves slower than foreground)
- No flashing, looping, or jarring transitions
- Motion should feel calm and intentional

## Color System

**Foundation:**
- Multiple dark shades for depth—avoid single flat black
- Charcoal range: #1a1a1a to #2d2d2d
- Mid-dark grays: #3a3a3a to #4a4a4a for elevated surfaces

**Accent:**
- Single muted accent: cyan (#00d9ff at 70% opacity) OR muted green (#00ff88 at 70% opacity)
- Use sparingly for links, highlights, and key interactive elements only

## Typography

**Hierarchy:**
- Monospace font family for technical feel (e.g., 'Fira Code', 'JetBrains Mono', 'Source Code Pro')
- Hero: 3xl-5xl, bold weight
- Section headings: 2xl-3xl, medium weight
- Body text: base-lg, regular weight with increased line-height (1.7) for readability
- Code/technical terms: inline monospace with slight accent color tint

**Readability:**
- Light gray text (#e5e5e5 - #f0f0f0) on dark backgrounds
- Soft local overlays behind text blocks if background is busy (backdrop-blur with dark semi-transparent bg)
- Maintain clean spacing—never place busy visuals directly behind text

## Layout System

**Spacing:**
- Use Tailwind units: 4, 8, 12, 16, 24 for consistent rhythm
- Section padding: py-20 to py-32 on desktop, py-12 to py-16 on mobile
- Content max-width: max-w-6xl for standard sections, max-w-4xl for text-heavy content

**Structure (Single Page, Smooth Scroll):**
1. Hero - Name, title, brief technical tagline
2. About - Professional background, expertise summary
3. Skills - Organized by category (pentesting, vuln research, tools)
4. Research/Projects - Cards with key findings and methodologies
5. certificates/Blog - External article cards (open in new tab), "Read all certificates" external link
6. Contact - Professional contact methods and social links

## Component Design

**Cards (Projects/Certificates):**
- Semi-transparent dark background with subtle border
- Hover state: slight elevation, accent border glow
- Clean typography hierarchy
- External link indicator for certificates

**Navigation:**
- Fixed/sticky header with anchor links
- Monospace font
- Smooth scroll behavior
- Active section indicator with accent color

**Buttons/Links:**
- Primary: Accent color border with transparent fill, text in accent
- Hover: Filled with accent color, text inverts to dark
- Minimal padding, technical appearance

## Technical Aesthetic Principles

**Must Feel:**
- Intentional and precise
- Minimal but not empty
- Structured with depth
- Built by someone who values technical excellence

**Avoid:**
- Flashy effects or neon cyber visuals
- Decorative gimmicks
- Marketing-style hype
- Pure black flat backgrounds
- Bright colors or brand logos in background

## Images

**No hero image required** - This is a technical portfolio where the animated background IS the visual centerpiece. The hero section focuses on typography and the persistent background animation.

**Project/Research Cards:**
- Optional small technical diagrams or vulnerability visualizations
- Keep minimal and purposeful—only if they add technical context

## Final Impression

The site should feel **alive, not empty**—powered by the ever-present animated background layer. Dark but readable through tonal variation. Structured with intentional depth from the layered background system. Technical without being decorative. The background is not a section feature—it's the foundational visual layer that unifies the entire experience.