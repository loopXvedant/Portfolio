# Security Researcher Portfolio

## Overview
Single-page portfolio website for an Offensive Security / Bug Bounty professional. Features a technical, hacker-built aesthetic with a persistent animated background using Canvas for geometric grid and network patterns.

## Current State
- **Complete**: Frontend with all sections (Hero, About, Skills, Projects, Certificates, Contact)
- **Animated Background**: Canvas-based with geometric network patterns, subtle grid, and noise texture overlay
- **Theme**: Dark charcoal theme with muted cyan accent color (#00b4c8)
- **Typography**: Monospace fonts (Fira Code, JetBrains Mono)

## Project Architecture

### Frontend (`client/src/`)
- `App.tsx` - Main router
- `pages/Home.tsx` - Single-page portfolio composition
- `components/AnimatedBackground.tsx` - Canvas-based animated background with network nodes and grid
- `components/Navigation.tsx` - Sticky navigation with smooth scroll
- `components/Footer.tsx` - Simple footer
- `components/sections/` - All portfolio sections:
  - `HeroSection.tsx` - Hero with title and CTAs
  - `AboutSection.tsx` - About with stats
  - `SkillsSection.tsx` - Skills organized by category
  - `ProjectsSection.tsx` - Research and project cards
  - `CertificateSection.tsx` - Blog article links (external)
  - `ContactSection.tsx` - Contact info and social links

### Backend (`server/`)
- Express server serving static files
- No database required for static portfolio

## Design System
- Background: Charcoal (#1a1a1a - #252525), never pure black
- Primary/Accent: Muted cyan (185 70% 45%)
- Cards: Semi-transparent with backdrop blur (bg-card/60)
- Typography: Monospace for technical feel
- Borders: Subtle with cyan tint

## User Preferences
- Technical, minimal, intentional aesthetic
- Slow, calm animations
- No flashy effects or neon colors
- Background visible across all sections
