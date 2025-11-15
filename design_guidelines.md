# Design Guidelines for Dev Filter Technology Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium industrial/B2B websites with modern aesthetics. Think Apple's minimalism meets industrial sophistication - clean, spacious, professional with moments of visual delight through animation.

## Core Design Elements

### Typography
- **Headings**: Inter or Poppins (600-700 weight) for modern, clean impact
- **Body**: Inter or Open Sans (400-500 weight) for excellent readability
- **Sizes**: Hero headlines (48-72px desktop), Section headers (32-48px), Body (16-18px), Captions (14px)
- **Hierarchy**: Strong contrast between heading and body sizes, generous letter-spacing for headings (0.02em)

### Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-8, mt-12, py-16, etc.)
- Section padding: py-16 to py-24
- Component spacing: gap-6 to gap-12
- Container max-width: max-w-7xl with px-6 for edge breathing room

### Visual Treatment

**Glass-morphism Elements**:
- Semi-transparent backgrounds (bg-white/10 or bg-black/5)
- Backdrop blur (backdrop-blur-md to backdrop-blur-lg)
- Subtle borders (border border-white/20)
- Applied to: product cards, feature cards, navigation, testimonial cards

**Gradients**:
- Primary gradient: Soft blue-to-purple or teal-to-blue (bg-gradient-to-br from-blue-500/20 to-purple-500/20)
- Accent gradient: Subtle warm tones for CTAs (from-orange-400 to-pink-500)
- Background gradients: Very subtle, low opacity (opacity-10 to opacity-20)

## Page-Specific Design

### Home Page
**Hero Section**: 
- Full viewport height (min-h-screen) with centered content
- Large animated headline with staggered word/letter reveal
- Floating product images positioned around the hero text (absolute positioning, subtle parallax effect)
- Primary CTA button with gradient background and blur backdrop
- Images: 3-4 product images floating at different depths

**Product Showcase**:
- 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- Glass-morphism cards with product image, title, brief description
- Hover effect: subtle scale transform and shadow increase

**Why Choose Us / Industries**:
- 2-column layout alternating image-text sections
- Icon-based feature highlights in 4-column grid
- Images: Industrial settings, manufacturing facilities, quality control

**Testimonials**:
- Horizontal scrolling carousel or 3-card grid
- Glass cards with quote, client name, company logo placeholder
- Star ratings and company logos

### Products Page
- Masonry or standard grid layout (3 columns desktop)
- Each card: Large product image, category name, brief tagline, "Learn More" CTA
- Smooth hover animations: lift effect (translate-y-2), enhanced shadow

### Product Details Page
- Hero with large product image (50% width, sticky on scroll)
- Content sidebar: Introduction, tabbed sections for Features/Technical/Applications
- Image gallery for multiple product views
- Accordion or tab interface for organized information
- CTA section at bottom: "Request Quote" or "Contact Us"

### About Us Page
- Hero section with company mission statement
- Timeline: Vertical with animated reveal on scroll, milestones connected by line
- Mission/Vision: Side-by-side cards with icons
- Certifications: Logo grid (4-5 columns) with glass-morphism cards
- Images: Team photos, facility images, certification badges

### Contact Page
- Split layout: Form (60%) + Contact info/map placeholder (40%)
- Form fields with modern styling: outlined borders, focus states with glow
- Floating labels or placeholder text
- Glass-morphism container for form
- Success/error states with smooth transitions

## Component Library

**Navigation**:
- Fixed/sticky header with glass-morphism effect (becomes more opaque on scroll)
- Logo left, navigation links center/right
- Hamburger menu for mobile with full-screen overlay

**Buttons**:
- Primary: Gradient background with white text, rounded-lg, px-8 py-3
- Secondary: Outlined with glass effect, hover fills with gradient
- Blur backdrop for buttons on images

**Cards**:
- Glass-morphism treatment throughout
- Consistent border-radius (rounded-xl to rounded-2xl)
- Subtle shadows that enhance on hover
- Image aspect ratio: 4:3 or 16:9 for consistency

**Forms**:
- Outlined inputs with focus glow effect
- Labels above inputs (not floating, for clarity)
- Error states: red border with shake animation
- Success states: green checkmark with fade-in

## Animation Strategy

**Scroll Animations** (GSAP/AOS):
- Fade-in from opacity 0 to 1
- Slide-in: translateY(50px) to 0
- Stagger animations: Cards/items appear sequentially (0.1-0.2s delay)
- Parallax: Images move slower than scroll speed
- Trigger point: When element is 20-30% into viewport

**Interaction Animations**:
- Button hover: Scale 1.05, shadow increase (150ms ease)
- Card hover: translateY(-8px), shadow enhance (200ms ease)
- Navigation: Smooth color transitions (300ms)
- Form focus: Border glow with 200ms ease

**Page Load**:
- Hero text: Staggered fade-in and slide-up
- Floating images: Fade-in with scale from 0.8
- Navigation: Slide down from top

## Images

**Required Images**:
- Hero: 3-4 high-quality product images (filters, cartridges, dust collectors) - PNG with transparency preferred
- Product pages: Each of 9 products needs 2-3 images showing different angles/applications
- About page: Company facility, team photo, quality control process
- Testimonial section: Client company logos (6-8)
- Industries section: Industrial settings, manufacturing environments

**Image Treatment**:
- Soft shadows and rounded corners
- Some images with subtle gradient overlays
- Product images on transparent/white backgrounds

## Responsive Behavior
- Desktop (1280px+): Multi-column grids, horizontal layouts
- Tablet (768-1279px): 2-column grids, stacked sections
- Mobile (<768px): Single column, full-width cards, stacked navigation

**Principle**: Premium doesn't mean cluttered. Generous whitespace, purposeful animations that enhance (not distract), and glass-morphism used strategically create a modern, trustworthy industrial brand presence.