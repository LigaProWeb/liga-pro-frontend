---
name: Pro-Athletic Performance
colors:
  surface: '#fff8f6'
  surface-dim: '#efd5ca'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1eb'
  surface-container: '#ffeae1'
  surface-container-high: '#fee3d8'
  surface-container-highest: '#f8ddd2'
  on-surface: '#261812'
  on-surface-variant: '#5a4136'
  inverse-surface: '#3d2d26'
  inverse-on-surface: '#ffede6'
  outline: '#8e7164'
  outline-variant: '#e2bfb0'
  surface-tint: '#a04100'
  primary: '#a04100'
  on-primary: '#ffffff'
  primary-container: '#ff6b00'
  on-primary-container: '#572000'
  inverse-primary: '#ffb693'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#5d5f5f'
  on-tertiary: '#ffffff'
  tertiary-container: '#989999'
  on-tertiary-container: '#2f3132'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#7a3000'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fff8f6'
  on-background: '#261812'
  surface-variant: '#f8ddd2'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  button-text:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  container-margin: 24px
  gutter: 16px
---

## Brand & Style

The design system is engineered for a high-performance sports management environment. It evokes the energy of the field and the precision of the front office. The brand personality is aggressive yet professional, utilizing high-contrast visuals to drive focus and urgency.

The aesthetic is a hybrid of **Modern Minimalism** and **High-Contrast Bold**, stripping away unnecessary flourishes to prioritize data and action. It utilizes a "stadium-lighting" approach: bright whites and vibrant oranges set against a neutral, concrete-like light gray foundation. This creates a clean, industrial, and distinctly athletic feel that resonates with coaches, scouts, and team executives.

## Colors

The palette is anchored by a high-octane Primary Orange (#FF6B00), used strategically for primary actions and critical highlights. The Background (#F3F4F6) provides a cool, neutral canvas that prevents eye fatigue during long sessions of data management.

- **Primary:** #FF6B00 — Used for buttons, active states, and key brand moments.
- **Surface:** #FFFFFF — Used for cards and containers to pop against the light gray background.
- **Accents:** Pure Black (#000000) is reserved for high-contrast borders and heavy headings, while White (#FFFFFF) is used for text on primary backgrounds.
- **Feedback:** Use standard semantic reds and greens, but keep them desaturated to ensure the primary orange remains the dominant "signal" color.

## Typography

This design system uses **Montserrat** exclusively to maintain a geometric, urban, and modern athletic feel.

Headlines utilize heavy weights (700-800) and tighter letter spacing to mimic the impactful typography found in sports broadcasting and jersey design. Labels and buttons use uppercase transformations to heighten the sense of authority and clarity. Body text is kept at a medium weight to ensure legibility against the light gray and white backgrounds.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to ensure data density remains manageable, transitioning to a fluid model for tablet and mobile.

- **Desktop:** 12-column grid with a 1280px max-width, 24px gutters.
- **Tablet:** 8-column grid with 16px gutters.
- **Mobile:** 4-column grid with 16px margins.

The spacing rhythm is based on a 4px baseline, but defaults to 16px (md) for most component spacing to maintain a "breathable" but professional density. Use larger vertical increments (48px+) between distinct content sections to reinforce the high-contrast hierarchy.

## Elevation & Depth

This design system avoids soft, floating aesthetics in favor of a "grounded" look. Depth is conveyed through **Low-contrast outlines** and **Sharp layers**.

- **Level 0 (Background):** #F3F4F6.
- **Level 1 (Cards/Containers):** #FFFFFF with a 1px border of #E5E7EB or a very tight, dark shadow (0px 2px 4px rgba(0,0,0,0.05)).
- **Level 2 (Hover/Active):** A slightly more pronounced black border (1px solid #000000) to indicate interactivity.
- **Level 3 (Modals):** Pure white background with a thicker 2px black border and a high-contrast backdrop overlay (Black at 40% opacity).

## Shapes

The shape language is **Soft (0.25rem)**. This slight rounding provides a professional, modern finish without losing the aggressive, technical edge of the athletic aesthetic.

- **Buttons & Inputs:** 4px (0.25rem) corner radius.
- **Cards:** 8px (0.5rem) corner radius for a slightly softer container feel.
- **Avatars:** Circular (Full) to distinguish human elements (players/staff) from structural data elements.

## Components

### Buttons
- **Primary:** #FF6B00 background, #FFFFFF text, Uppercase Montserrat, Bold. No gradient.
- **Secondary:** Transparent background, 2px #000000 border, #000000 text.
- **Ghost:** Transparent background, #4B5563 text, no border.

### Cards
- White background, 1px border (#E5E7EB), 8px corner radius. Headlines inside cards should be Bold and Black.

### Input Fields
- White background, 1px border (#D1D5DB). On focus, the border becomes 2px #FF6B00.

### Chips & Badges
- For status (e.g., "Active", "Injured"), use high-contrast backgrounds with white text. For tags, use light gray backgrounds with black text.

### Progress Bars
- Background: #E5E7EB, Fill: #FF6B00. Use sharp 0px radius on the fill itself for a more "data-driven" look within the 4px rounded container.

### Sports-Specific Components
- **Scoreboards:** Large display typography for numbers, pure black backgrounds with white and orange text for high-impact visibility.
- **Stat Tables:** Zebra striping using #F9FAFB, with #000000 headers and 1px horizontal dividers.
