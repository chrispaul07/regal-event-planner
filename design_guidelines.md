# Regal Events Planners - Design Guidelines

## Design Approach
**Reference-Based Approach**: Luxury events industry with emphasis on sophisticated visual identity. Drawing inspiration from high-end hospitality and events brands (similar to The Knot, Zola) while maintaining unique royal elegance through the purple-and-gold brand palette.

## Core Design Elements

### A. Color Palette
**Dark Mode** (Primary):
- Primary Background: 44 100% 15% (Royal Purple #2C004E)
- Accent: 45 72% 53% (Gold #D4AF37)
- Surface: 0 0% 100% (White #FFFFFF)
- Text on Dark: 0 0% 100%
- Text on Light: 44 100% 15%

**Light Mode** (Secondary surfaces):
- Background: 0 0% 98%
- Text: 44 100% 15%

### B. Typography
**Font Families**:
- Headings: 'Playfair Display', serif (Google Fonts)
- Body: 'Poppins', sans-serif (Google Fonts)

**Type Scale**:
- Hero Headline: text-6xl lg:text-7xl, font-bold
- Section Headers: text-4xl lg:text-5xl, font-bold
- Subheadings: text-2xl lg:text-3xl, font-semibold
- Body: text-base lg:text-lg, font-normal
- Small Text: text-sm

### C. Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section Padding: py-16 lg:py-24
- Container Max Width: max-w-7xl
- Component Gaps: gap-6 lg:gap-8

### D. Component Library

**Navigation**:
- Sticky navbar with royal purple background
- Logo positioned left, navigation links right
- Gold underline on active/hover states
- Mobile: Hamburger menu with slide-in drawer

**Hero Section**:
- Full viewport height (min-h-screen) with centered content
- Logo prominently displayed above headline
- Tagline: "Turning Your Vision Into Reality" in Playfair Display
- Two CTAs: Primary gold button ("View Services"), Secondary outline button ("Contact Us")
- Subtle gradient overlay on background
- Background: Deep royal purple with decorative gold accent patterns

**Service Cards**:
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- White background cards with gold border on hover
- Gold icons at top (use Heroicons)
- Service titles in Playfair Display
- Short descriptions in Poppins
- Rounded corners (rounded-xl)

**Gallery Grid**:
- Masonry-style or uniform grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Purple overlay on images (opacity-0 hover:opacity-30 transition)
- Gold border appears on hover (border-4 border-gold)
- Modal/lightbox for full-size preview with navigation arrows

**Team Profile Cards**:
- Two-column layout on desktop
- Circular profile images with gold border
- Name in Playfair Display, role in Poppins
- White background cards with subtle shadow

**Contact Form**:
- Fields: Name, Email, Message (textarea)
- Gold borders (border-gold focus:ring-gold)
- White input backgrounds with purple text
- Gold submit button with white text
- Two-column layout: Form left, contact info + map right on desktop

**Footer**:
- Royal purple background
- Three-column grid: About/Services/Contact
- Gold divider lines between sections
- Social media icons in gold
- Copyright in white text

### E. Animations & Interactions
**Page Transitions**: Fade-in on route change using Framer Motion
**Scroll Animations**: Sections fade up on scroll into view
**Hover States**:
- Cards: Subtle lift (translateY) + shadow increase
- Buttons: Brightness increase for gold, border glow for outline
- Links: Gold underline animation
- Images: Scale 1.05 on hover

**Transition Timing**: duration-300 for most interactions, duration-500 for page transitions

## Images

**Hero Section**:
- Large background image suggestion: Elegant event setup (ballroom with chandeliers, gold accents, purple lighting) from Unsplash
- Image should be overlaid with purple gradient (opacity-70) to ensure text readability
- Logo placed as centered foreground element

**Gallery Page**:
- 12-15 event photos from Unsplash categories: weddings, corporate events, celebrations, elegant table settings
- Mix of wide and portrait orientations
- Keywords: luxury events, wedding decor, corporate gala, celebration

**About Page**:
- Team profile placeholder images (professional headshots from Unsplash or UI Faces)
- Optional: Background image for "Our Story" section (subtle, behind content)

**Services Cards**:
- Background patterns or subtle icons, not full photos
- Keep focus on typography and gold iconography

## Page-Specific Guidelines

**Home**: Hero + "Why Choose Us" (3-4 cards) + "Our Promise" section with gold accents
**About**: Company story with elegant typography, mission/values with gold dividers, team grid
**Services**: 4 service cards in grid, each expandable or linking to dedicated sections
**Gallery**: Photo grid with category filters (All, Weddings, Corporate, Private)
**Contact**: Split layout - form + info/map, include address, phone, email, business hours

## Accessibility
- Maintain WCAG AA contrast ratios (white text on royal purple passes)
- Form inputs have clear labels and focus states
- Modal dialogs are keyboard navigable
- Alt text for all images

## Responsive Breakpoints
- Mobile: Base styles (< 768px)
- Tablet: md: (768px - 1024px)
- Desktop: lg: (> 1024px)
- Stack multi-column layouts to single column on mobile