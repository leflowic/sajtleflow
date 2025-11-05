# Studio LeFlow - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Creative Industry)

Drawing inspiration from premium music production studios and creative platforms like Spotify, SoundCloud, and modern agency sites. The design emphasizes bold visual storytelling, professional credibility, and the energy of music creation while maintaining Serbian market sensibilities.

**Core Principles:**
- Premium yet accessible aesthetic that appeals to artists at all levels
- Bold typography that commands attention
- Dark-themed foundation with vibrant accent moments
- Photography-driven storytelling showing studio environment and creative process
- Professional trust signals balanced with creative edge

## Typography System

**Primary Font:** Inter or Work Sans (Google Fonts)
- Clean, modern sans-serif with excellent Serbian Cyrillic support
- Used for navigation, body text, and service descriptions

**Display Font:** Montserrat Bold or Bebas Neue (Google Fonts)
- Impactful headlines and hero text
- Studio name and section headers

**Hierarchy:**
- Hero Headline: text-5xl to text-7xl, font-bold, tracking-tight
- Section Headers: text-4xl to text-5xl, font-bold
- Subsections: text-2xl to text-3xl, font-semibold
- Body Text: text-base to text-lg, leading-relaxed
- Fine Print (terms): text-sm, leading-normal

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-20 lg:py-32
- Component spacing: gap-8, gap-12
- Element margins: mb-6, mb-8, mb-12
- Micro-spacing: p-4, p-6

**Container Strategy:**
- Full-width sections with max-w-7xl inner containers
- Content sections: max-w-6xl mx-auto px-6
- Text-heavy areas: max-w-4xl for readability

**Grid Systems:**
- Services: 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Portfolio/Gallery: Masonry-style or 2-column asymmetric layout
- Terms/Rules: Single column max-w-3xl for easy reading

## Page Structure & Components

### Homepage

**Hero Section (Full Viewport):**
- Large hero image: Professional studio environment with recording equipment, mixing console, or artist in session
- Overlaid headline: "Studio LeFlow" with tagline "Profesionalna Muzička Produkcija u Beogradu"
- Primary CTA: "Zakažite Sesiju" (blurred background button)
- Secondary info: "Mix • Master • Video Produkcija"
- Height: min-h-screen with content centered

**Services Section:**
- 3-column grid showcasing main services
- Each card contains:
  - Large icon (music note, waveform, video camera from Heroicons)
  - Service title (bold, text-2xl)
  - 3-4 bullet points of what's included
  - "Saznaj Više" link
- Services: Snimanje & Mix/Master | Instrumentali & Gotove Pesme | Video Produkcija

**Process/Why Choose Us:**
- 2-column split layout
- Left: Image of studio equipment/producer at work
- Right: 4-5 bullet points explaining expertise, equipment quality, experience
- Trust signals: Years in business, number of completed projects

**Portfolio Gallery:**
- Grid of recent work (album covers, video thumbnails)
- Overlay on hover showing artist name and service type
- "View Full Portfolio" CTA

**Social Proof:**
- 2-3 column testimonial cards
- Artist name, project type, quote
- Optional artist photo placeholder

**CTA Section:**
- Centered, bold headline: "Spremni za Vašu Sledeću Produkciju?"
- Primary and secondary CTAs
- Contact info: phone, email, address

### Services Detail Pages

For each service category, create dedicated pages:

**Layout:**
- Hero with service-specific image
- Detailed description (2-column: text + supporting image)
- Pricing tiers or packages (if applicable)
- Equipment/technology used
- Sample work gallery
- Booking CTA

### Pravila i Uslovi (Terms & Rules Page)

**Structure:**
- Clean, professional single-column layout
- Introductory paragraph explaining commitment to quality
- Sections with clear headers:
  - **Politika Avansa**: 50% avans obavezan pri rezervaciji, nepovratan
  - **Razlozi Nepovrativosti**: 
    - Rezervacija studio vremena (blokiranje termina za druge klijente)
    - Tehnička priprema (setup opreme, kreativna priprema)
    - Angažovanje kreativnog tima
  - **Otkazivanje i Izmene**: Minimum 48h notice za izmenu termina
  - **Plaćanje**: Prihvaćeni načini plaćanja, rok za finalno plaćanje
  - **Autorska Prava**: Ko poseduje prava na snimljeni materijal
  - **Revizije**: Broj uključenih revizija po usluzi

**Visual Treatment:**
- Professional but approachable tone
- Use borders/dividers between sections
- Highlight key terms in semibold
- Add small icons for visual interest

### Contact/Booking Page

**2-Column Split:**
- Left (60%): Contact form
  - Name, Email, Phone
  - Service selection dropdown
  - Preferred date/time
  - Message/Project description
  - "Pošalji Upit" button
- Right (40%): 
  - Studio address with map placeholder
  - Phone and email
  - Working hours
  - Social media links
  - "Pozovite nas direktno" CTA

## Component Library

### Navigation
- Sticky header with semi-transparent backdrop blur
- Logo left, menu items center/right
- Menu: Početna | Usluge | Portfolio | Pravila | Kontakt
- Mobile: Hamburger menu with smooth slide-in

### Buttons
**Primary CTA:**
- Rounded-lg, px-8, py-4
- Bold text, text-lg
- When on images: backdrop-blur-md with semi-transparent background
- No custom hover states (Button component handles this)

**Secondary:**
- Outlined variant or subtle background
- Same sizing as primary

### Cards (Services/Portfolio)
- Rounded-xl
- Subtle shadow (shadow-lg on hover)
- Padding: p-6 to p-8
- Clear visual hierarchy within card

### Gallery/Portfolio Items
- Aspect ratio maintained (aspect-video or aspect-square)
- Smooth image loading
- Overlay with project info on hover

### Footer
- 3-column layout on desktop, stacked on mobile
- Column 1: Studio info, logo, tagline
- Column 2: Quick links (navigation)
- Column 3: Contact info, social media
- Bottom bar: Copyright, legal links
- Background matches overall dark theme

## Images

**Required Images:**

1. **Hero Image (Homepage):** High-quality photo of Studio LeFlow's main recording room - showing mixing console, monitors, acoustic treatment, professional atmosphere. Slightly darkened for text overlay readability.

2. **Services Section Icons:** Use Heroicons library - microphone for recording, adjusters for mixing, film for video production.

3. **Process Section:** Studio equipment close-up or producer working at DAW, showing professional setup.

4. **Portfolio Gallery:** 6-9 placeholder slots for album artwork, video thumbnails, or artist photos from previous sessions.

5. **Contact Page Map:** Placeholder for Google Maps embed showing Belgrade location.

6. **Services Detail Pages:** Each service gets 2-3 images showing relevant equipment/process (recording booth, mixing session, video shoot setup).

All images should convey professionalism, creativity, and technical excellence of music production environment.

## Animation Guidelines

**Minimal, Purposeful Motion:**
- Smooth page transitions
- Gentle fade-ins for sections on scroll (use sparingly)
- Hover states on cards/buttons (scale: 1.02, smooth transition)
- No distracting parallax or excessive scroll-triggered animations
- Focus on smooth, professional interactions

## Accessibility

- High contrast text throughout
- Keyboard navigation support
- Semantic HTML structure
- Alt text for all images
- Form labels properly associated
- Focus indicators visible

---

This design creates a premium, professional presence for Studio LeFlow that builds trust with artists while showcasing creative capabilities and clear business practices.