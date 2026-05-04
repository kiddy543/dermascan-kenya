# DermaScan Kenya — Design System

## Aesthetic
Professional medical diagnostic tool for rural Kenya. Medical green teal accent, warm sand/cream neutrals, approachable and trustworthy. No gradients. Clean card hierarchy with soft shadows. Mobile-first.

## Palette
| Token | Light (L C H) | Dark (L C H) | Usage |
|-------|---------------|-------------|-------|
| Primary (Teal) | 0.55 0.18 180 | 0.7 0.15 180 | Trust, diagnostic actions, interactive focus |
| Accent (Orange) | 0.65 0.22 45 | 0.72 0.18 45 | Warnings, CTA buttons, disease alerts |
| Destructive (Red) | 0.55 0.22 30 | 0.65 0.19 22 | High-risk alerts, severe conditions |
| Background | 0.98 0.02 85 | 0.12 0.01 200 | Page foundation |
| Muted | 0.92 0.03 85 | 0.25 0.01 200 | Section dividers, secondary content |
| Foreground | 0.25 0.02 210 | 0.95 0.02 85 | Body text, primary content |

## Fonts
- Display: Inter (clean, medical-grade, modern)
- Body: Inter (optimized for mobile readability)
- Mono: JetBrainsMono (data precision, chart labels)

## Zones
| Zone | Treatment |
|------|----------|
| Header | bg-card border-b-primary accent-underline |
| Content | bg-background alternating bg-muted/20 sections |
| Cards | bg-card shadow-card border-border rounded-lg |
| Form Fields | bg-input ring-primary focus states |
| CTA Buttons | bg-primary text-primary-foreground shadow-medical |
| Results Charts | chart-1 (primary), chart-2/3/4/5 (diseases) |

## Patterns
- Symptom selection: Card grid with teal check states
- Form submission: Primary button with shadow-medical
- Results display: Stacked cards with probability bars
- Treatment section: Muted background with readable typography
- Regional context: Subtly styled info in footer
- Touch targets: 44px minimum on mobile

## Spacing
- Small: 0.5rem (6px)
- Medium: 1rem (16px)
- Large: 1.5rem (24px)
- Extra: 2rem (32px)

## Typography Scale
- H1: 2rem / 2.5rem (mobile / desktop) | Weight: 600
- H2: 1.5rem / 1.875rem | Weight: 600
- Body: 1rem / 1.125rem | Weight: 400
- Small: 0.875rem | Weight: 400
- Label: 0.75rem | Weight: 600 uppercase

## Motion
- Transitions: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Focus states: ring-2 ring-offset-2 ring-primary
- Loading: Subtle pulse animation

## Dark Mode
Full support. Teal shifts to lighter hue (0.7 L), backgrounds to dark slate (0.12 L). Text remains readable with 0.95 L foreground. Accent orange brightens proportionally.

## Accessibility
- WCAG AA+ contrast on all text/background pairs
- Focus ring visible on all interactive elements
- Touch-friendly buttons: 44px minimum
- Form labels properly associated
- Alt text on all diagnostic images
- Medical disclaimer prominent

## Mobile-First Breakpoints
- sm: 640px (tablet)
- md: 768px (landscape tablet)
- lg: 1024px (desktop)
