---
name: injection-molding-wi
description: Modern, clean, and high-legibility industrial work instruction interface for injection molding shopfloor operations
colors:
  primary: "#111827"
  primary-surface: "#1f2937"
  accent: "#d97706"
  accent-hover: "#b45309"
  neutral-bg: "#fafbfc"
  surface: "#ffffff"
  surface-border: "#e5e7eb"
  surface-border-subtle: "#f3f4f6"
  text-primary: "#111827"
  text-secondary: "#4b5563"
  text-muted: "#9ca3af"
  safety-alert-bg: "#fef3c7"
  safety-alert-bg-soft: "#fffbeb"
  safety-alert-border: "#f59e0b"
  safety-alert-text: "#92400e"
  danger-bg: "#fef2f2"
  danger-bg-hover: "#fee2e2"
  danger-border: "#ef4444"
  danger-border-soft: "#fecaca"
  danger-text: "#991b1b"
  success-bg: "#f0fdf4"
  success-border: "#10b981"
  success-border-soft: "#d1fae5"
  success-text: "#065f46"
  blue-accent: "#2563eb"
  blue-bg-soft: "#eff6ff"
  purple-accent: "#7c3aed"
  purple-bg-soft: "#f5f3ff"
  orange-accent: "#ea580c"
  danger-dark: "#7f1d1d"
  caution-dark: "#78350f"
  caution-border-soft: "#fde68a"
  border-dark: "#cbd5e1"
  slate-muted: "#94a3b8"
typography:
  display:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  heading-lg:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
  heading:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  heading-sm:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  title:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  badge:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  micro:
    fontFamily: "'Prompt', 'Plus Jakarta Sans', -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
---

# Design System & Visual Specification

## Overview
This interface serves in **Operate mode** for machine operators in plastics manufacturing. Redesigned with a modern, clean, and airy aesthetic inspired by modern industrial tools (Linear, Apple, Vercel), it emphasizes high-contrast legibility, calm spatial grouping without excessive borders, and modern typography using Prompt and Plus Jakarta Sans.

## Colors
- **Ground & Structure**: Crisp, serene neutral ground (`#fafbfc`) with pure white floating panels (`#ffffff`) and hairline borders (`#e5e7eb`).
- **Primary Text**: Deep slate/charcoal (`#111827`) with muted secondary labels (`#4b5563`).
- **Accent Signals**:
  - Warm Amber (`#d97706` / `#fffbeb`) for important temperature/thermal notices.
  - Emerald Green (`#10b981` / `#f0fdf4`) for verified checklists and online status.
  - Safety Crimson (`#ef4444` / `#fef2f2`) for emergency and safety warnings.

## Typography
- **Primary Font**: `Prompt` for Thai text — modern, geometric, clean loopless aesthetic.
- **Secondary / Numerical Font**: `Plus Jakarta Sans` for crisp English labels and technical readouts.
- **Reading Measure**: 65–75 characters per line, line-height 1.6 for comfortable reading.

## Layout
- **Modern Clean Industrial Layout**:
  - **Header**: Sleek, borderless or single subtle line, displaying machine ID and emergency guide.
  - **Top Step Tracker**: Clean horizontal stepper with connected progress line and minimal circular indicators.
  - **Main Viewport (2-Column Balanced Architecture)**:
    - **Left Column (Action & Visuals)**: Clear step title in plain language, sleek technical SVG schematic, and modern interactive checklist with smooth micro-interactions.
    - **Right Column (Context & Reference)**: Key parameter targets, sense check points (Visual, Audible, Tactile), and minimalist safety alert banner.
  - **Navigation Dock**: Spacious, touch-friendly primary action buttons with clear ready states.

## Do's and Don'ts
- **DO**: Use whitespace and subtle background shifts to group content instead of heavy nested borders.
- **DO**: Keep typography weights balanced (400, 500, 600) rather than heavy black.
- **DON'T**: Create cards inside cards or loud rainbow badge borders.
