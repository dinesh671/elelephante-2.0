---
name: Heritage Minimalist
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#444748'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#805533'
  on-secondary: '#ffffff'
  secondary-container: '#fdc39a'
  on-secondary-container: '#794e2e'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cca730'
  on-tertiary-container: '#4f3e00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdcc5'
  secondary-fixed-dim: '#f4bb92'
  on-secondary-fixed: '#301400'
  on-secondary-fixed-variant: '#653d1e'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
  charcoal-obsidian: '#1A1A1A'
  cognac-heritage: '#8B5E3C'
  champagne-gold: '#D4AF37'
  parchment-white: '#F9F7F2'
  leather-tan: '#C29B6D'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
  sku-id:
    fontFamily: Montserrat
    fontSize: 11px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  section-padding: 120px
  mobile-margin: 20px
---

## Brand & Style

This design system embodies the "Heritage Minimalist" aesthetic, positioning the product as a timeless artifact of quality and craftsmanship. The target audience is a discerning consumer who values "Material Honesty"—the tactile reality of leather grain, stitching precision, and the weight of genuine luxury.

The visual narrative is built on extreme editorial clarity. It leverages a high-end fashion magazine's approach to whitespace, ensuring that products are never crowded, but rather "curated" within the interface. The emotional response should be one of quiet confidence, reliability, and institutional prestige.

### Style Pillars
- **Minimalism:** Use generous negative space to frame high-resolution photography.
- **Corporate/Modern:** A structured, balanced layout that suggests professionalism and established heritage.
- **Tactile:** While the UI is digitally clean, the photography must convey physical texture (grain, warmth, finish).

## Colors

The palette is rooted in the natural tones of fine leathercraft and precious metals.

- **Primary (Charcoal Obsidian):** Used for primary typography, icons, and structural borders. It provides a grounded, authoritative weight.
- **Secondary (Cognac Heritage):** Inspired by aged leather, this is used for subtle accents, category labels, and secondary interactive states.
- **Tertiary (Champagne Gold):** Reserved for high-importance highlights, "New" badges, or premium CTA details.
- **Neutral (Parchment White):** The background canvas. It is a soft, warm off-white that reduces eye strain and feels more organic than pure digital white.

**Usage Note:** Avoid gradients. Rely on solid blocks of rich color to maintain the "Heritage" feel.

## Typography

The typographic strategy creates a tension between traditional luxury and modern precision.

- **Headlines (Playfair Display):** These should be treated as editorial elements. Use high contrast and tight letter spacing for large display text.
- **Body & UI (Montserrat):** Used for readability. To enhance the "premium" feel, increase letter spacing (tracking) on body text and labels.
- **SKU & Technical Labels:** These should be small, all-caps, and widely tracked, echoing the labeling found on high-end luxury packaging.

## Layout & Spacing

This design system uses a **fixed grid** model on desktop to maintain white-space integrity and a **fluid grid** on mobile.

- **Desktop (1440px+):** 12-column grid, 1280px max-width. Sections are separated by significant vertical padding (120px+) to allow the brand's photography to breathe.
- **Tablet:** 8-column grid with 24px gutters.
- **Mobile:** 4-column fluid grid. Margins are reduced to 20px, and section padding is scaled down to 60px.

**Rhythm:** Use an 8px base unit. All internal component padding should be a multiple of 8.

## Elevation & Depth

To maintain "Material Honesty," the system avoids artificial dropshadows or floating effects. Depth is communicated through:

- **Tonal Layers:** Using the neutral "Parchment White" as the base and "Charcoal" for high-contrast overlays (like navigation drawers).
- **Ambient Shadows:** Only used on product photography to ground the objects in a physical space. These shadows should be extremely soft, diffused, and low-opacity (5-8%), suggesting natural window light.
- **Low-Contrast Outlines:** Use 1px solid borders in a slightly darker version of the background (e.g., `#EBE8E0`) to define card boundaries without creating visual noise.

## Shapes

The shape language is "Soft-Modern." We avoid fully rounded "pill" shapes which feel too casual/tech-centric.

- **Primary Radius:** 4px (Soft). This applies to buttons, input fields, and small cards. It softens the "Brutalist" edge while maintaining a professional, structured silhouette.
- **Product Images:** Should remain sharp (0px radius) to emphasize the clean-cut nature of leather craftsmanship and architectural precision.

## Components

### Buttons
- **Primary:** Solid Charcoal Obsidian background, Champagne Gold or White text. No border. Hover state: Cognac Heritage background.
- **Secondary:** Transparent background, Charcoal 1px border. Hover state: Soft fill of the neutral parchment color.

### Input Fields
- 1px solid border in Charcoal (at 20% opacity). Label in `label-caps` typography above the field. Focused state: Border opacity increases to 100%.

### Product Cards
- No shadows. 1px light border. The product name uses `headline-md` and the SKU uses `sku-id`. High-resolution product shots must fill the top 70% of the card.

### Chips & Tags
- Rectangular with 2px radius. Light Tan background with Charcoal text. Used for "In Stock" or "Limited Edition" status.

### Dividers
- Use thin, 1px horizontal lines in Charcoal (10% opacity) or Cognac to separate major sections, mimicking the layout of a broadsheet newspaper or high-end lookbook.