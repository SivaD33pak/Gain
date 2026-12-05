# GAIN TCI — Unified Homepage Design & MVP Specification

**Document Purpose:** Master handoff specification combining the visual design audit of `GAIN Commerce Institute Homepage.png` ([homepage-design-analysis.md](file:///d:/Projects/GAIN%20TCI/homepage-design-analysis.md)) with the product, functional, and Linear MVP requirements (`P1`, `P2`, `P4`, `P7`).  
**Brand:** GAIN — The Commerce Institute (`gaintci.in`)  
**Central Objective:** Convince prospective commerce students that GAIN is the right paid e-learning platform, enable functional course discovery, and guide visitors toward registration and enrollment.

---

## 1. Five Core Jobs of the Homepage

Every visual and functional element must serve one of these five user jobs:
1. **Understand GAIN:** Recognize the institute, its identity, and its commerce education offerings.
2. **Understand the Learning Platform:** See how GAIN supports structured learning, recorded lessons, study materials, and course navigation.
3. **Discover Courses:** Browse featured published courses and see what learning opportunities are available.
4. **Explore Further:** Navigate seamlessly into `/courses` (Course Catalogue) and individual course detail pages.
5. **Become a Student:** Access `Sign Up` or `Login` and transition into the paid student learning portal.

---

## 2. Cross-Check Summary: Visual Mockup vs. MVP Requirements

Before building, resolve the following gaps identified between the V2 visual mockup (`GAIN Commerce Institute Homepage.png`) and the frozen Linear/MVP recommendations:

| Area | Mockup Status | Required Alignment / Fix | Priority |
| :--- | :--- | :--- | :--- |
| **Header CTA** | Has `Login` + `Sign Up`; no `Explore Courses` CTA in header | Add a prominent `Explore Courses` link/button in the header (`P1` / `SIV-38`), keeping header **non-sticky** for initial release | **Essential** |
| **Featured Course Price** | Course cards show thumbnail, title, description, and CTA only | Add **current price** (where applicable) to featured course cards without adding checkout/purchase UI | **Essential** |
| **Featured Course Data** | Placeholder copy (`Featured course example 01–03`) | Bind dynamically to published, admin-featured courses ordered by admin config; exclude unpublished/archived (`P2.2`, `P2.3`) | **Essential** |
| **Course States** | Shows populated 3-card state only | Design and implement **loading** (skeleton), **empty** (0 featured courses), and **error** fallback states (`P2.5`) | **Essential** |
| **Eyebrow Typo** | `WHYLEARN LEARNING OPPORTUNITIES` in Section 5 | Fix spacing/copy to `LEARNING OPPORTUNITIES` or `FEATURED COURSES` | **Essential** |
| **Platform Benefits** | 3 generic cards (learning, discovery, access) | Refine copy (or expand to 4 cards) to accurately reflect real MVP features: structured learning, course discovery, recorded video lessons, and study notes/documents | **Essential** |
| **Testimonials** | Shows unattributed placeholder quote | Treat section as **conditional** (`P2.1`): populate only with genuine, approved student testimonials/photos/achievements; **omit entirely** if unavailable | **Conditional** |
| **Footer Extras** | Logo + tagline, links, contact, copyright | Optionally add approved short institute description in brand column, social links (when supplied), and FAQ link (when `/faq` exists). Keep newsletter excluded (`P1.5`) | **Recommended** |

---

## 3. Visual Design System & Tokens

### 3.1 Color Palette

| Role | Approximate Hex | Usage |
| :--- | :--- | :--- |
| **Primary Dark (Navy)** | `#0E2647` | Headings (`H1`–`H3`), outlined button borders/text, footer background |
| **Primary Brand Blue** | `#0B63A3` | Primary CTA buttons, highlighted headline keywords (`GAIN.`, `commerce.`), eyebrow labels, inline text links, icons |
| **Secondary Sky Blue** | `#2E8BC0` | Logo accents, subtle gradient highlights, decorative quotation mark (`#6CA6D8`) |
| **Soft Ice Blue (Tint)** | `#EAF3FB` | Alternating section background ("Why Learn With GAIN"), icon badge backgrounds, testimonial container |
| **Canvas White** | `#FFFFFF` | Main page background, header, feature/course cards, inverted CTA button |
| **Body Text (Slate)** | `#4A5568` | Paragraphs, subtitles, card descriptions |
| **Muted Border / Divider** | `#D8E3EE` / `#E2E8F0` | Card borders (`1px solid`), intro strip & testimonial vertical dividers |
| **Footer Muted Text** | `#CBD5E1` | Footer links, contact details, copyright; vertical/horizontal footer dividers at `rgba(255, 255, 255, 0.15)` |

### 3.2 Typography
- **Primary Sans-Serif:** Geometric/humanist sans-serif (`Inter`, `Plus Jakarta Sans`, or `DM Sans`).
- **Accent Script Font (Logo Lockup Only):** Cursive/script typeface (`Dancing Script` or `Pacifico`) for *"Your Path to Commerce Excellence"*.
- **Type Scale:**
  - **Eyebrow:** `12px`–`13px`, Bold (`700`), Uppercase, letter-spacing `0.06em`–`0.08em`, Primary Brand Blue.
  - **Hero `H1`:** `44px`–`52px`, Bold (`700`–`800`), line-height `1.15`, Deep Navy with inline Primary Blue emphasis.
  - **Section `H2`:** `28px`–`34px`, Bold (`700`), Deep Navy.
  - **Card `H3`:** `18px`–`20px`, Bold (`700`), Deep Navy.
  - **Body / Subtitle:** `15px`–`16px`, Regular (`400`), Slate Gray, line-height `1.6`.
  - **Links / Footer:** `13px`–`14px`, Semi-bold (`600`) for links; Regular (`400`) for footer items.

### 3.3 Layout, Framing & Elevation
- **Container:** Centered max-width `1200px`–`1280px` with `24px`–`32px` horizontal padding; `64px`–`80px` vertical section padding.
- **Border Radii:** Buttons `6px`–`8px`; Cards & icon badges `10px`–`12px`; Inset course thumbnails `8px`–`10px`; Testimonial & Pre-footer CTA banners `16px`.
- **Elevation:** Flat-modern style using `1px solid #D8E3EE` borders and light ambient shadows (`0 4px 16px rgba(14, 38, 71, 0.04)`).

---

## 4. Eight-Section Homepage Blueprint (Visual + Functional Specs)

### 01. Header & Navigation (`Essential` · `P1 / SIV-38`)
- **Behavior:** Standard **non-sticky** full-width white bar (`~76px` height) with subtle bottom border/shadow; collapses into an accessible mobile drawer/hamburger menu on smaller viewports.
- **Left (Brand Lockup):** Official GAIN logo — rising **4-bar** chart (ascending left-to-right in blue/cyan) wrapped by a dark navy upward-sweeping curved arrow + `GAIN` / `THE COMMERCE INSTITUTE` / script tagline *"Your Path to Commerce Excellence"*.
- **Center (Nav Links):** `Home` (active state in `#0B63A3` with offset `2px` bottom underline), `About`, `Courses`, `Contact`.
- **Right (Actions):**
  - `Explore Courses` (prominent CTA or emphasized action linking to `/courses` — *to be added alongside auth buttons*).
  - `Login` (outlined button, `1px solid #0E2647`, navy text, compact padding).
  - `Sign Up` (solid `#0B63A3` button, white text, compact padding).

### 02. Hero Section (`Essential` · `P2 / SIV-46`)
- **Visual Layout:** Full-width split/blended banner (`~520px`–`580px` desktop height). Left soft ice-blue-to-white gradient smoothly feathers into a full-bleed right-side photograph of smiling commerce students collaborating around a laptop with textbooks. *(Use genuine, approved institute/student photography when finalized).*
- **Left Content Column (`max-width: ~540px`, vertically centered):**
  - **Eyebrow:** `THE COMMERCE INSTITUTE` with a `~32px` horizontal blue accent line on its right.
  - **Headline (`H1`):** `Your Path to Commerce Excellence Starts with GAIN.` (`GAIN.` in Primary Brand Blue).
  - **Subheadline:** *"A focused learning platform for commerce students, designed to build strong fundamentals and support your academic growth."*
  - **CTAs:**
    - Primary: `Explore Courses →` (solid `#0B63A3`, routes to `/courses`).
    - Secondary: `About GAIN` (outlined `#0E2647`, routes to `/about`).

### 03. Introduction to GAIN (`Essential` · `P2 / SIV-46`)
- **Visual Layout:** White background, 2-column grid (`~45% / 55%` split), vertically centered, separated by a **subtle vertical divider line** (`1px solid #E2E8F0`).
- **Left Column:** Vertical Primary Blue accent bar (`3px`–`4px` wide) along the left edge of `H2`: `A focused learning journey in commerce.` (`commerce.` in `#0B63A3`).
- **Right Column:** Concise approved overview explaining who GAIN is, its educational purpose, and its commerce offerings, followed by `Learn more about GAIN →` (routes to `/about`). Detailed mission/vision/history stay on `/about`.

### 04. Why Learn with GAIN? (`Essential` · `MVP Capabilities`)
- **Visual Layout:** Full-width Soft Ice Blue (`#EAF3FB`) section. Left-aligned header (`WHY LEARN WITH GAIN` eyebrow, `H2`: *A platform designed to support your learning.*, short subtitle) above a **3- or 4-column equal-width white card grid** (`12px` radius, `48px × 48px` Soft Ice Blue icon badge on left, title + description on right).
- **Content Alignment (Must reflect implemented MVP features only):**
  1. **Structured learning** *(Open-book icon)* — Organized academic content and clear commerce subject progression.
  2. **Course discovery** *(Stacked-layers icon)* — Easy navigation through available courses and learning offerings.
  3. **Recorded lessons** *(Laptop/play icon)* — Self-paced access to recorded course videos.
  4. **Learning resources** *(Document/notes icon, optional 4th card or merged cleanly into 3rd)* — Access to study documents, notes, and basic learning progress tracking where implemented.

### 05. Featured Courses (`Essential` · `P2.2 / SIV-48`, `P2.3 / SIV-49`)
- **Visual Layout:** White background. Header row with left title stack (fixed eyebrow `LEARNING OPPORTUNITIES`, `H2` *Explore featured courses*, subtitle) and right-aligned `Browse all courses →` link (`/courses`).
- **Card Grid & Anatomy:** 3-column grid (`24px` gap). Each card (`12px`–`16px` radius, `1px solid #D8E3EE`, `16px`–`20px` padding) displays:
  - **Inset** `16:10` rounded thumbnail inside the card padding.
  - **Course Title (`H3`)**
  - **Short Description**
  - **Current Price** *(where applicable — addition required over mockup)*
  - **Action Link:** `View course details →` (navigates to that course's details page).
- **Data & Visibility Rules:**
  - Pull dynamically from live platform course records (never hardcode).
  - Show only **published** courses marked **featured**, strictly following administrator-configured display order.
  - Exclude unpublished and archived courses.

### 06. Student Voices / Testimonials (`Conditional` · `P2.1 / SIV-47`)
- **Visual Layout:** White outer section framing a rounded (`16px`) Soft Ice Blue (`#EAF3FB`) container split into 2 columns (`~42% / 58%`) by a vertical divider (`1px solid #D8E3EE`).
  - **Left:** `STUDENT VOICES` eyebrow, `H2` *Learning with GAIN*, subtitle.
  - **Right:** Decorative sky-blue opening quote mark (`“`) positioned side-by-side to the top-left of the italicized quote text.
- **Strict Content Rule:** **Conditional/Optional.** Display *only* genuine, client-approved testimonials, student photos, or verified achievements. **Never fabricate quotes, names, ratings, or stats.** Omit the entire section if approved material is unavailable.

### 07. Final Explore Courses CTA (`Recommended`)
- **Visual Layout:** Centered rounded banner (`16px` radius, `32px`–`48px` padding) with a Deep Navy-to-Primary Blue diagonal gradient (`#093567` → `#0B63A3`) and subtle curved geometric wave overlays.
- **Content:** Left white `H2` (*Ready to find your course?*) + light-blue subtitle (*Explore the available learning programmes at GAIN.*); right inverted white CTA button `Explore Courses →` linking to `/courses`.

### 08. Footer (`Essential` · `P1.5 / SIV-43`)
- **Visual Layout:** Full-width Deep Navy (`#0E2647`) background. Top 5-column layout with a **vertical divider** (`1px solid rgba(255,255,255,0.15)`) separating the wider Brand column from 4 navigation/info columns, above a full-width horizontal rule and copyright line.
- **Columns:**
  1. **Brand:** Inverted white/light-blue GAIN 4-bar logo lockup + approved short institute description (optional/when approved).
  2. **Quick Links:** `Home`, `About`, `Courses`, `Contact` (plus `FAQ` if `/faq` is live).
  3. **Account:** `Login`, `Sign Up`.
  4. **Legal:** `Privacy Policy`, `Terms & Conditions`, `Refund Policy`.
  5. **Contact & Social:** Mail (`support@gaintci.in`), Phone (`+91 98765 43210`), Location (`Kerala, India`), and official social links when supplied.
- **Bottom Bar:** `© GAIN TCI. All rights reserved.` *(Explicitly no newsletter signup in MVP)*.

---

## 5. Critical Runtime States & Non-Functional Requirements (`P2.4–P2.6`, `P7`)

### 5.1 Dynamic States (`P2.5 / SIV-51`)
- **Featured-Course Loading:** Render card-shaped skeleton placeholders while course records fetch so layout shift (CLS) is prevented.
- **Empty State (0 Featured Courses):** Show a clean, non-broken fallback message with a `Browse all courses →` CTA to `/courses` (or gracefully collapse/adapt the grid).
- **Error State:** If course retrieval fails, display a recoverable error notice with a retry option without breaking the rest of the homepage.

### 5.2 Scope Boundaries — What Stays OFF the Homepage (`P4 / SIV-60`)
Keep the homepage focused; link out to dedicated routes instead of crowding the landing page:
- **Course Catalogue (`/courses`):** Full search bar, category filters, and organizational academic hierarchy (`Programme/Course` → `Year`).
- **Course Details:** Subject, Module, and Chapter selection (the purchasable levels).
- **Checkout:** Payment & UPI flows (zero purchase forms on homepage).
- **Dedicated Pages:** Full history (`/about`), enquiry form (`/contact`), FAQs (`/faq`), legal policies, and Student Portal (`/login`).
- **Explicitly Excluded from MVP:** Multi-slide promotional carousels, unverified animated stat counters, topper rankings, institute location showcase, blog/news feeds, YouTube carousels, mobile app promos, newsletter subscription, and unverified testimonials.

### 5.3 Technical Quality Standards (`P7 / SIV-81`)
- **Responsiveness:** Dedicated layouts for desktop (`≥ 1024px`), tablet (`768px–1023px`, 2-col grids/adjusted spacing), and mobile (`< 768px`, hamburger menu, stacked hero with readable text contrast, 1-col card grids, stacked testimonial/CTA/footer).
- **Accessibility (WCAG 2.2 Level AA):** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>`, `aria-current="page"` on active nav link, visible keyboard focus rings, descriptive `alt` text on photos, and verified contrast across gradients and `#EAF3FB` tints.
- **Interactive Micro-states:** Button hover fills (`#095287` primary / light tint secondary), clickable course card lift (`translateY(-2px)`) + border highlight, and `translateX(4px)` arrow transition on hover.
- **SEO & Performance:** Developer-managed `<title>`, meta description, canonical URL, proper indexing rules, responsive `srcset`/next-gen image optimization (`WebP`/`AVIF`), and Core Web Vitals optimization.

---

## 6. Master Implementation & Acceptance Checklist (15 Items)

- [ ] **P1:** Shared non-sticky header, responsive mobile navigation, and standard footer
- [ ] **P1:** Approved GAIN light & dark SVG logo marks and brand typography/palette applied
- [ ] **P2:** Hero headline, supporting copy, approved student visual, and primary/secondary CTAs
- [ ] **P2:** Concise GAIN introduction and educational offerings with `/about` link
- [ ] **P2:** Platform benefits section accurately reflecting real MVP capabilities
- [ ] **P2:** Featured courses connected to live platform records (including price where applicable)
- [ ] **P2:** Enforce `published` + `featured` visibility rules and administrator display ordering
- [ ] **P2:** Course cards route cleanly to corresponding Course Details pages
- [ ] **P2:** All `Explore Courses` CTAs (Header, Hero, Courses header, Pre-footer) route to `/courses`
- [ ] **P2:** Loading skeletons, empty state, and error handling implemented for featured courses
- [ ] **P2:** Testimonials rendered conditionally *only* with approved, genuine content (omitted otherwise)
- [ ] **P2:** Responsive verification across desktop, tablet, and mobile viewports
- [ ] **P7:** WCAG 2.2 Level AA accessibility, contrast, and keyboard navigation audit passed
- [ ] **P7:** SEO metadata, canonical URLs, and indexing behavior configured
- [ ] **P7:** Responsive image optimization and Core Web Vitals performance verified
