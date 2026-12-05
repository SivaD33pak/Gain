# GAIN — The Commerce Institute: Homepage Design Analysis & Handoff Specification

**Source Reference:** `GAIN Commerce Institute Homepage.png`  
**Target Use:** Design AI / Frontend Implementation Handoff  
**Brand:** GAIN — The Commerce Institute (`gaintci.in`)  

---

## 1. Design Vision & Aesthetic Direction

- **Overall Style:** Clean, trustworthy, modern EdTech / academic institute interface. The layout balances institutional credibility with an approachable, student-friendly aesthetic.
- **Visual Strategy:** High-contrast typography on crisp white and soft ice-blue surfaces, anchored by a deep navy footer and vibrant primary-blue calls to action. Generous whitespace and consistent card framing keep the page scannable and uncluttered.
- **Target Audience:** Commerce students (college/high-school/professional exam learners in India) looking for structured, reliable online/hybrid courses.

---

## 2. Design System & Tokens

### 2.1 Color Palette

| Role | Approximate Hex | Usage |
| :--- | :--- | :--- |
| **Primary Dark (Navy)** | `#0E2647` | Headings (`H1`–`H3`), outlined button borders/text, footer background |
| **Primary Brand Blue** | `#0B63A3` | Primary CTA buttons, highlighted headline keywords (`GAIN.`, `commerce.`), eyebrow labels, inline text links, icons |
| **Secondary Sky Blue** | `#2E8BC0` | Logo accents, subtle gradient highlights, quotation mark graphic |
| **Soft Ice Blue (Tint)** | `#EAF3FB` | Alternating section background ("Why Learn With GAIN"), icon badge backgrounds, testimonial container background |
| **Canvas White** | `#FFFFFF` | Main page background, header, feature/course cards, inverted CTA button |
| **Body Text (Slate)** | `#4A5568` | Paragraphs, subtitles, card descriptions |
| **Muted Border / Divider** | `#D8E3EE` | Card borders (`1px solid`), testimonial vertical divider, footer bottom rule |
| **Footer Muted Text** | `#CBD5E1` | Footer navigation links, contact details, copyright notice |

### 2.2 Typography

- **Primary Font Family (UI & Headings):** Geometric or humanist sans-serif (e.g., `Inter`, `Plus Jakarta Sans`, or `DM Sans`).
- **Accent Script Font (Logo Tagline Only):** Cursive/script typeface (e.g., `Dancing Script` or `Pacifico`) for *"Your Path to Commerce Excellence"*.
- **Type Scale & Hierarchy:**
  - **Eyebrow Labels:** `12px`–`13px`, Bold (`700`), Uppercase, wide letter-spacing (`0.06em`–`0.08em`), Primary Brand Blue.
  - **Hero `H1`:** `44px`–`52px`, Bold (`700`–`800`), tight line-height (`1.15`), Deep Navy with inline Primary Blue emphasis.
  - **Section `H2`:** `28px`–`34px`, Bold (`700`), Deep Navy.
  - **Card `H3`:** `18px`–`20px`, Bold (`700`), Deep Navy.
  - **Body / Subtitle:** `15px`–`16px`, Regular (`400`), Slate Gray, line-height `1.6`.
  - **Small / Link / Footer:** `13px`–`14px`, Medium/Semi-bold (`500`–`600`) for links; Regular (`400`) for footer items.

### 2.3 Layout, Spacing & Elevation

- **Content Container:** Centered max-width container (`1200px`–`1280px`) with `24px`–`32px` horizontal padding on desktop.
- **Section Rhythm:** `64px`–`80px` vertical padding per section.
- **Border Radius:**
  - Buttons: `6px`–`8px`
  - Cards & Icon Badges: `10px`–`12px`
  - Course Card Thumbnails: `8px`–`10px`
  - Large Containers (Testimonial box, Pre-footer CTA banner): `16px`
- **Elevation:** Flat-modern aesthetic—cards rely on `1px solid #D8E3EE` borders and very subtle ambient drop shadows (`0 4px 16px rgba(14, 38, 71, 0.04)`).

---

## 3. Section-by-Section Breakdown

### Section 1: Top Navigation Bar (Header)
- **Layout:** Full-width white bar (`~76px` height) with a subtle bottom border/shadow separating it from the hero, using a flex container with space-between alignment.
- **Left (Brand Lockup):**
  - Icon: Rising **4-bar** chart (ascending left-to-right in shades of blue/cyan) wrapped by a dark navy upward-sweeping curved arrow.
  - Text stack: `GAIN` (bold navy), `THE COMMERCE INSTITUTE` (small all-caps), and *"Your Path to Commerce Excellence"* (script font).
- **Center (Navigation Links):**
  - Horizontal list: `Home`, `About`, `Courses`, `Contact`.
  - **Active State:** `Home` is styled in Primary Brand Blue with a `2px` bottom underline indicator slightly offset beneath the label.
- **Right (Auth Actions):**
  - `Login`: Outlined button (`1px solid #0E2647`, white background, navy text, compact padding).
  - `Sign Up`: Solid Primary Brand Blue button (`#0B63A3` background, white text, compact padding).

### Section 2: Hero Section
- **Layout:** Full-width split/blended banner (`~520px`–`580px` height on desktop).
  - **Background:** Soft light-blue-to-white gradient on the left that seamlessly feathers/blends into a full-bleed lifestyle photograph on the right.
  - **Right Visual:** Authentic campus photograph of four smiling students collaborating around a laptop outdoors with textbooks in the foreground.
- **Left Content Column (Max-width ~540px, vertically centered):**
  - **Eyebrow:** `THE COMMERCE INSTITUTE` accompanied by a short horizontal blue rule (`~32px` wide) to its right.
  - **Headline (`H1`):** `Your Path to Commerce Excellence Starts with GAIN.` (`GAIN.` highlighted in Primary Brand Blue).
  - **Subheadline:** *"A focused learning platform for commerce students, designed to build strong fundamentals and support your academic growth."*
  - **CTA Group (Horizontal flex, `12px`–`16px` gap):**
    - Primary CTA: `Explore Courses →` (Solid `#0B63A3`, white text, right-arrow icon).
    - Secondary CTA: `About GAIN` (Outlined `#0E2647` border, transparent/white fill, navy text).

### Section 3: Intro / Mission Strip
- **Background:** White (`#FFFFFF`).
- **Layout:** 2-column grid (`~45% / 55%` split), vertically centered, separated by a **subtle vertical divider line** (`1px solid #E2E8F0`) between the two columns.
- **Left Column:**
  - Vertical Primary Blue accent bar (`3px`–`4px` wide) spanning the height of the heading on its left edge.
  - **Heading (`H2`):** `A focused learning journey in commerce.` (`commerce.` in Primary Brand Blue).
- **Right Column:**
  - **Body Copy:** *"GAIN is a commerce-focused learning platform that offers structured courses and high-quality learning resources. Our goal is to provide students with a clear, reliable and supportive learning experience."*
  - **Text Link:** `Learn more about GAIN →` (Primary Brand Blue, medium/bold weight).

### Section 4: Value Proposition ("Why Learn With GAIN")
- **Background:** Full-width Soft Ice Blue (`#EAF3FB`).
- **Header (Left-aligned):**
  - **Eyebrow:** `WHY LEARN WITH GAIN`
  - **Heading (`H2`):** `A platform designed to support your learning.`
  - **Subtitle:** *"Get access to structured courses, clear learning paths and a focused study experience."*
- **Content Grid:** 3 equal-width cards (`24px` gap).
  - **Card Anatomy:** White background, `12px` radius, `1px` subtle border, horizontal internal layout with a `48px × 48px` rounded-square Soft Ice Blue icon container on the left and text stack on the right.
  - **Card 1:** Open-book line icon | **Commerce-focused learning** | *"Study with a clear and structured approach to key commerce subjects."*
  - **Card 2:** Stacked-layers line icon | **Clear course discovery** | *"Easily explore available courses and find the right learning path for your goals."*
  - **Card 3:** Laptop/video-play line icon | **Student learning access** | *"Learn at your own pace with organised and easy-to-use resources."*

### Section 5: Featured Courses
- **Background:** White (`#FFFFFF`).
- **Header Row:** Flex container (`space-between`, bottom-aligned).
  - **Left:**
    - **Eyebrow:** `WHYLEARN LEARNING OPPORTUNITIES` *(Note: Mockup contains a typo "WHYLEARN" missing a space — normalize to `WHY LEARN` or `LEARNING OPPORTUNITIES` in production).*
    - **Heading (`H2`):** `Explore featured courses`
    - **Subtitle:** *"A selection of published courses from our learning platform."*
  - **Right:** Text link `Browse all courses →` (Primary Brand Blue).
- **Content Grid:** 3 equal-width course cards (`24px` gap).
  - **Card Anatomy:** White background, `12px`–`16px` radius, `1px solid #D8E3EE` border, `16px`–`20px` uniform internal padding.
    - **Thumbnail:** **Inset** rounded `16:10` image inside the card padding (not edge-to-edge bleed) at the top (Card 1: textbooks & calculator on wooden desk; Card 2: open textbook in library; Card 3: laptop with course UI on desk with plant).
    - **Title (`H3`):** `Featured course example 01` / `02` / `03` *(placeholder titles to be wired to CMS/course catalog)*.
    - **Description:** *"A short and clear course description about what this course covers."*
    - **Action Link:** `View course details →` (Primary Brand Blue, bold).

### Section 6: Student Voices (Testimonial)
- **Background:** White outer section with a centered, rounded (`16px`) Soft Ice Blue (`#EAF3FB`) container.
- **Layout:** 2-column layout (`~42% / 58%`) separated by a subtle vertical divider line (`1px solid #D8E3EE`).
  - **Left Column:**
    - **Eyebrow:** `STUDENT VOICES`
    - **Heading (`H2`):** `Learning with GAIN`
    - **Subtitle:** *"Hear from our learners about their learning experience, study progress and how GAIN has supported their journey."*
  - **Right Column:**
    - Horizontal/side-by-side layout: a large decorative opening quotation mark (`“`) in muted sky blue (`#6CA6D8`) positioned to the top-left **beside** the quote text block.
    - Italicized quote text (also wrapped in quotation marks): *“A clean and well-structured platform that makes learning more organised and effective.”*

### Section 7: Pre-Footer Conversion Banner
- **Layout:** Centered rounded container (`16px` radius) with `32px`–`48px` internal padding.
- **Background:** Rich diagonal gradient from Deep Navy (`#093567`) to Primary Brand Blue (`#0B63A3`) with subtle curved abstract wave overlays.
- **Flex Content (`space-between`, vertically centered):**
  - **Left:**
    - **Heading (`H2`):** `Ready to find your course?` (White, bold).
    - **Subtitle:** *"Explore the available learning programmes at GAIN."* (Light ice-blue/white).
  - **Right:**
    - **CTA Button:** `Explore Courses →` (White background, Deep Navy text, `8px` radius).

### Section 8: Footer
- **Background:** Full-width Deep Navy (`#0E2647`).
- **Top Grid:** 5-column layout (Brand column wider, separated from the 4 link/info columns by a **subtle vertical divider line** `1px solid rgba(255, 255, 255, 0.15)`):
  1. **Brand Column:** Inverted white/light-blue GAIN logo lockup (white curved arrow + 4 ascending bars, `GAIN`, `THE COMMERCE INSTITUTE`, script tagline).
  2. **Quick Links:** `Home`, `About`, `Courses`, `Contact`.
  3. **Account:** `Login`, `Sign Up`.
  4. **Legal:** `Privacy Policy`, `Terms & Conditions`, `Refund Policy`.
  5. **Contact:** Icon + text rows:
     - Mail icon: `support@gaintci.in`
     - Phone icon: `+91 98765 43210`
     - Location pin icon: `Kerala, India`
- **Bottom Bar:** Subtle horizontal top border (`rgba(255, 255, 255, 0.12)`) with left-aligned copyright: `© GAIN TCI. All rights reserved.`

---

## 4. Responsive & Interactive Implementation Notes (For Design AI)

1. **Responsive Breakpoints:**
   - **Mobile (`< 768px`):** Collapse center nav + auth buttons into a hamburger menu; stack hero text above or below a cropped hero image (ensure text contrast if overlaid); stack 3-column feature/course grids into 1 column; stack intro strip, testimonial, and pre-footer CTA vertically; stack footer columns into 1–2 columns.
   - **Tablet (`768px`–`1024px`):** 2-column grid for courses or horizontal scroll; compact header spacing.
2. **Interactive States:**
   - **Buttons:** Subtle darken (`#095287`) on primary hover, light tint fill on outlined button hover, clear keyboard focus rings.
   - **Course & Feature Cards:** Gentle lift (`translateY(-2px)`) and border-color transition to `#93C5FD` / `#0B63A3` on hover for clickable course cards.
   - **Links with Arrows (`→`):** Slight rightward translation of the arrow icon (`translateX(4px)`) on hover.
3. **Content Cleanup Before Production:**
   - Fix the eyebrow typo in Section 5 (`WHYLEARN LEARNING OPPORTUNITIES` → `LEARNING OPPORTUNITIES` or `WHY LEARN WITH US`).
   - Replace `Featured course example 01–03` and generic descriptions with dynamic course data.
   - Consider adding a student attribution (name/course) under the testimonial quote in Section 6, or converting it into a multi-quote carousel if multiple testimonials are available.
4. **Asset & Accessibility Checklist:**
   - **Logo Variants:** SVG logo mark + lockup in both light-mode (navy/blue) and dark-mode/footer (white/light-blue).
   - **Photography:** 1 landscape campus collaboration hero photo (subject positioned right-of-center to allow clean left gradient blending) + 3 landscape `16:10` course thumbnails.
   - **Icons:** Consistent `1.5px`–`2px` stroke line icons (open book, stacked layers, laptop with play button, arrow-right, mail, phone, map-pin).
   - **Accessibility:** Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), descriptive `alt` attributes for hero and course thumbnails, `aria-current="page"` on active `Home` nav link, and WCAG AA contrast checks on gradient/tinted backgrounds.
