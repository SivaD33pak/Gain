# GAIN – The Commerce Institute | Complete Design & Engineering Handoff

**Purpose:** Single source of truth documenting the visual design system, product architecture, current codebase structure, and every iterative design refinement made to the **GAIN – The Commerce Institute** homepage so the next design or engineering agent can continue seamlessly across remaining pages and backend integration.

---

## 1. Current Workspace Structure

```text
GAIN TCI/
├── Assets/
│   ├── Hero image.png                  # Right-aligned hero campus photograph ("GAIN THE COMMERCE INSTITUTE")
│   └── Logo/
│       ├── GAIN.png                    # Official wordmark PNG (2400×697, transparent)
│       └── Logo.png                    # Official 3-bar + arrow emblem PNG (1302×1208, transparent, used as favicon & lockup)
├── Markdown/
│   ├── GAIN Commerce Institute Homepage.png
│   ├── homepage-design-analysis.md
│   ├── homepage-master-specification.md
│   ├── homepage-master-specification 1.md
│   └── handoff.md                      # This master handoff document
└── Pages/
    └── Home/
        ├── homepage.html               # Semantic HTML5 homepage (standalone, zero CDN CSS frameworks)
        ├── styles.css                  # Pure modular CSS with :root tokens & responsive breakpoints
        └── script.js                   # Vanilla JS adapters (nav, courses, reels, sample video, testimonials, form)
```

> **Path Note:** `Pages/Home/homepage.html` references `styles.css` and `script.js` in the same folder, and resolves all brand/hero media via `../../Assets/...`.

---

## 2. Product Direction & Workflow Rules

**GAIN – The Commerce Institute** is a **paid commerce e-learning platform** (not a WhatsApp-first tuition enquiry page).

### Intended Student Journey
`Homepage (/)` → `Course Catalogue (/courses)` → `Course Details (/courses/[slug])` → `Cart (/cart)` → `Get Started / Auth (/register, /login)` → `Razorpay Checkout` → `Verified Enrolment` → `Student Dashboard` → `Course Learning Interface (Recorded Lessons + Study PDFs)`

### Hard Rules for Next Agents
1. **No Hardcoded Courses in Production:** Featured courses on the homepage must come from live platform course records (`is_published = true`, `is_featured = true`, `is_archived = false`, ordered by `display_order`).
2. **No WhatsApp as Checkout/Enrolment:** WhatsApp (`+91 7306372226`) is retained **strictly for general enquiries and student support** (Footer + Floating Support Button), never on course cards or the hero CTA.
3. **Video & Document Security (MVP Spec):**
   - Paid recorded lessons use YouTube embeds inside the authenticated learning interface only after server-side entitlement verification.
   - Private study PDFs/documents live in Supabase Storage and are delivered via short-lived signed URLs.
   - The homepage exposes **only** one approved public sample lesson (`APPROVED_SAMPLE_LESSON`).
4. **No Fabricated Claims:** Student testimonials (`#student-voices`) stay hidden unless genuine, client-approved feedback is supplied in `APPROVED_TESTIMONIALS`.
5. **Target Architecture:** Target production stack is **Next.js + React + TypeScript + Tailwind CSS + Supabase**, preserving the exact visual system currently prototyped in `Pages/Home/`.

---

## 3. Visual Design System (`Pages/Home/styles.css`)

### 3.1 Color Tokens (`:root`)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--brand-navy` | `#0B2545` | Primary headings, footer background, announcement bar, dark text |
| `--brand-navy-mid` | `#13315C` | Gradient mid-stop in banners and video placeholders |
| `--brand-blue` | `#0B63A3` | Primary CTAs, active nav link, Malayalam hero line, eyebrow text, accents |
| `--brand-blue-hover` | `#095287` | Primary button hover state |
| `--brand-blue-bright` | `#1E88E5` | Logo/graphic accent |
| `--sky-blue` | `#38BDF8` | Subtle glow accents, quote marks, footer icons |
| `--ice-blue` | `#EAF3FB` | Soft icon badge fills, cart button fill, testimonial box |
| `--slate-surface` | `#F8FAFC` | Card backgrounds, form input surfaces |
| `--slate-body` | `#4A5568` | Body copy, subtitles, descriptions |
| `--muted-border` | `#D8E3EE` | `1px solid` card and input borders |
| `--divider-slate` | `#E2E8F0` | Header border, card footers |
| `--footer-muted` | `#CBD5E1` | Footer links & copyright text |
| `--gold-badge` | `#FACC15` | Hero `Accounting` highlighter underline, announcement `New Batches` pill |
| `--wa-green` | `#16A34A` | Floating WhatsApp support widget (`hover: #15803D`) |
| `--urgency-red` | `#DC2626` | Form validation error text |

### 3.2 Typography
- **Display & Headings:** `"Instrument Sans"` (`600`, `700`)
- **UI & Body:** `"Plus Jakarta Sans"` (`400`, `500`, `600`, `700`)
- **Malayalam Script:** `"Noto Sans Malayalam"` (`500`, `600`, `700`) — required for crisp rendering of `ഇനി എളുപ്പം!`
- **Logo Tagline Script:** `"Dancing Script"` (`600`, `700`) — *"Your Path to Commerce Excellence"*

### 3.3 Continuous Gradient Background Flow (Sections 4–11)
To eliminate jarring white-to-blue section transitions, **all middle sections between the Hero and Footer** use matched vertical linear gradients with **no horizontal section borders**, where each section's ending stop equals the next section's starting stop:

| Section | CSS Selector | Vertical Gradient (`180deg`) |
| :--- | :--- | :--- |
| 4. Instagram Reels | `.how-section` | `#ECF3FB 0%` → `#F5F9FE 48%` → `#FFFFFF 100%` |
| 5. Featured Courses | `.courses-section` | `#FFFFFF 0%` → `#F6FAFE 52%` → `#EDF4FC 100%` |
| 6. Why Choose GAIN | `.why-section` | `#EDF4FC 0%` → `#E7F1FB 50%` → `#F0F6FD 100%` |
| 7–8. Sample Lesson & Educator | `.sample-section` | `#F0F6FD 0%` → `#F8FBFF 55%` → `#FFFFFF 100%` |
| 9. Testimonials (Conditional) | `.voices-section` | `#FFFFFF` |
| 10. Final CTA Banner | `.final-cta-section` | `#FFFFFF 0%` → `#F7FAFE 100%` |
| 11. Get In Touch | `.contact-section` | `#F7FAFE 0%` → `#F1F7FD 50%` → `#EAF3FB 100%` |

*(Hero and Footer intentionally retain their own independent backgrounds.)*

### 3.4 CSS Utility Conventions
- **Visibility Toggle (`is-hidden`):** Uses `.is-hidden { display: none !important; }` rather than toggling Tailwind `hidden` alongside `flex`/`grid`, preventing specificity conflicts.
- **Subtle Outlined Fade CTA (`.btn-follow-gain`):** Shared rectangular outlined button (`min-width: 172px`, `height: 46px`, `border-radius: 4px`, `border: 1px solid rgba(11, 99, 163, 0.5)`, white translucent bg, solid `#0B63A3` hover) centered over a bottom gradient fade (`.reels-fade-footer` fading to `#FFFFFF`, `.courses-fade-footer` fading to `#EDF4FC`).

---

## 4. Section-by-Section Implementation & Design Decisions

Below is the exact current layout and all refinements finalized during design review:

### 1. Announcement Bar (`#announcement-bar`)
- Full-width Deep Navy (`#0B2545`) strip with gold `New Batches` badge and `/courses` link. Scrolls away naturally when the user scrolls down.

### 2. Fixed/Sticky Navigation Header (`.site-header`)
- **Behavior:** `position: sticky; top: 0; z-index: 40;` with `rgba(255, 255, 255, 0.96)` and `backdrop-filter: blur(10px)`. Pins cleanly at the top edge on scroll without overlapping the announcement bar at `y = 0`. Anchor targets use `scroll-margin-top: 84px`.
- **Brand Lockup (`.brand-lockup`):** Official transparent PNGs (`../../Assets/Logo/Logo.png` + `../../Assets/Logo/GAIN.png`) paired with `THE COMMERCE INSTITUTE` and script tagline *"Your Path to Commerce Excellence"*.
- **Center Nav (`.desktop-nav`):** `Home` (`/` active underline), `About` (`/about`), `Courses` (`/courses`), `Contact` (`/contact`).
- **Right Actions (`.desktop-actions`):**
  - **Cart Icon Button (`.btn-cart-icon`):** `40px × 40px` Soft Ice Blue icon button linking to `/cart` *(replaced the header `Explore Courses` pill)*.
  - **Single `Get Started` Button (`/register`):** Consolidated separate `Login` and `Sign Up` buttons into one primary CTA across header, mobile drawer, final banner, and footer.
- **Mobile Drawer (`< 1024px`):** Hamburger toggle (`#mobile-menu-toggle`) revealing nav links + `Cart` + `Get Started`.

### 3. Full-Screen Hero Section (`.hero-section`)
- **Viewport Height:** `min-height: calc(100vh - 110px); min-height: calc(100svh - 110px);`
- **Right-Aligned Blended Photo (`.hero-bg-media`):**
  - Displays `../../Assets/Hero image.png` (`width: 63%` at `1024px`, `65%` at `1280px+`).
  - **Right-Edge Anchor:** Uses `object-position: 100% 18%` on desktop (`100% 16%` on mobile/tablet inside `aspect-ratio: 3 / 2`) so **zero content is lost on the right** (keeping both students and the *"GAIN THE COMMERCE INSTITUTE"* wall sign fully intact).
  - **Subtle Edge Blending:** Tight CSS `mask-image` (`transparent 0%` → `#000 22%` on desktop; `26%` on mobile) paired with a light `.hero-bg-scrim` (`0.72` → `0` by `24%`) so the photo stays bright and crisp while melting into `#EFF6FC`.
- **Left Copy Block (`.hero-copy`):**
  - Shifted closer to the left edge (`max-width: 1400px` `.hero-container`, `padding-left: 24px`/`28px`) for breathing room next to the photo.
  - **Catchy Bilingual `<h1>`:**
    - **`Accounting`** (`52px` mobile → `94px` `xl`) with an isolated gold highlighter bar (`.hero-title-underline`, `z-index: -1` inside `isolation: isolate`) directly underneath `Accounting`.
    - **`ഇനി എളുപ്പം!`** (`40px` mobile → `76px` `xl` in `Noto Sans Malayalam`, `#0B63A3`).
  - **Smaller Subordinate Text:** *"Build Your Commerce Knowledge. Learn Beyond the Classroom."* (`18px`→`23px`) + supporting platform description (`15px`→`16.5px`).
  - **Single CTA:** `Explore Courses →` (`/courses`).
  - **Audience Strip:** `+1 & +2 Commerce (Kerala State & CBSE)` and `B.Com & BBA (Kerala FYUGP, Calicut & MG)`.
  - *Deliberately omitted per design iterations:* top pill badge, secondary `How It Works` button, `"Future Beyond Books"` strip item, and right-side educator portrait box.

### 4. Instagram Reels & Stories Showcase (`#how-it-works`)
- **Layout:** Replaced the earlier 3-step `Discover/Enrol/Learn` text cards with a **staggered 5-column vertical `9:16` Reel grid** (`.reels-grid`) modeled on the competitor reference UI:
  - `1200px+`: 5 columns with staggered vertical offsets (`.reel-card--offset-1` to `--offset-5`).
  - `768px–1199px`: 3-column grid.
  - `< 768px`: Horizontal snap-scrolling carousel (`flex: 0 0 72%`).
- **Placeholder & Embed Adapter (`INSTAGRAM_REELS` in `script.js`):** Supports `embedUrl` (Instagram Reel embed iframe), `videoUrl` (`.mp4` + `posterUrl`), or sleek navy-gradient `9:16` placeholder cards with frosted-glass play buttons.
- **Bottom Fade & CTA:** Removed top-right header link; added `.reels-fade-footer` gradient fade with centered **`Follow GAIN`** button + Instagram SVG logo linking to `https://www.instagram.com/gain.tci`.

### 5. Featured Courses (`#featured-courses`)
- **Data Adapter (`FEATURED_COURSE_RECORDS` in `script.js`):** Filters `is_published && !is_archived && is_featured` and sorts by `display_order`. Renders inset `16:10` thumbnail (with automatic SVG fallback via `attachImageFallback`), title, short description, price, and `View Course →` linking to `/courses/[slug]`.
- **Required Runtime States:** `ready`, `loading` (shimmer skeletons), `empty`, and `error` (with Retry button), testable via `window.setCoursesState('loading' | 'empty' | 'error' | 'ready')`.
- **Bottom Fade & CTA:** Removed top-right `Browse all courses` link; added `.courses-fade-footer` (`padding-bottom: 72px` on `.courses-showcase-wrap` so card prices/links stay uncovered) with centered **`Explore Courses`** button (`/courses`).

### 6. Why Choose GAIN (`#why-gain`)
- 5 educational benefit cards arranged in a balanced 6-column desktop grid (`3 × span-2` top row, `2 × span-3` bottom row):
  1. Class from the Base
  2. Step-by-Step Problem Solving
  3. Recorded Lessons & Study Materials
  4. Previous Year Question Discussions
  5. Academic Clarity & Student Support

### 7–8. Free Sample Lesson & Educator Introduction (`#sample-lesson`, `#about-educator`)
- **Left (`#sample-lesson`):** Responsive `16:9` public YouTube embed container driven by `APPROVED_SAMPLE_LESSON` in `script.js` (shows clean preview card until `youtubeId` is configured; embeds via `youtube-nocookie.com`).
- **Right (`#about-educator`):** Introduces **Sreedevi Siddarth (Commerce Faculty – CA Inter)** with links to `/courses` and `/about`.

### 9. Conditional Student Testimonials (`#student-voices`)
- Hidden (`is-hidden`) by default while `APPROVED_TESTIMONIALS` in `script.js` is empty; automatically reveals and populates a 2-column Soft Ice Blue quote card when approved reviews are added.

### 10. Final CTA Banner (`.final-cta-section`)
- Deep Navy-to-Blue rounded gradient wave banner (*"Ready to find your course?"*) with **`Explore Courses →`** (`/courses`) and **`Get Started`** (`/register`).

### 11. Get In Touch / Enquiry Section (`#get-in-touch`)
- 2-column layout right above the Footer:
  - **Left:** `GET IN TOUCH` / *"Have a question about GAIN?"* + three contact cards with inline SVG icons (`support@gaintci.in`, `+91 98765 43210`, `Kerala, India`).
  - **Right:** White card with `#enquiry-form` (`Full Name`, `Email Address`, `Message`, and `Send Enquiry` submit button with inline validation and `#enquiry-status` feedback in `script.js`).

### 12. Standard Public Footer & Floating Support Widget
- **Footer (`.site-footer`):** Deep Navy (`#0B2545`) 5-column layout.
  - **Brand Badge (`.brand-lockup--footer`):** Wraps `Logo.png` + `GAIN.png` + subtitle/tagline inside a crisp white rounded card so the black arrow and blue `GAIN` lettering stay true-to-brand and high-contrast on dark navy.
  - **Columns:** Quick Links (`Home`, `About`, `Courses`, `Contact`), Account (`Get Started` → `/register`), Legal (`/privacy-policy`, `/terms`, `/refund-policy`), and Support & Enquiries (WhatsApp `+91 7306372226`, Phone `+91 9074350114`, Email `gainthecommerceinstitute@gmail.com`, plus Instagram `@gain.tci` & Facebook `gaintci_2025` pills with inline SVG logos).
- **Floating WhatsApp Button (`.floating-wa`):** Fixed bottom-right green icon (`+91 7306372226`) for general enquiries & student support only.

---

## 5. Pending Content, Wiring & Open Items for Next Agent

1. **Reconcile Contact Details:** Confirm with the client whether `#get-in-touch` should keep `support@gaintci.in` / `+91 98765 43210` or switch to the client's verified support details (`gainthecommerceinstitute@gmail.com` / `+91 7306372226`) already used in the Footer.
2. **Connect Live Platform Data (Next.js + Supabase):**
   - Replace `FEATURED_COURSE_RECORDS` in `script.js` with a Supabase query filtering `is_published = true`, `is_featured = true`, ordered by `display_order`.
   - Replace the temporary `lh3.googleusercontent.com` course thumbnail URLs with Supabase Storage / approved local assets.
   - Connect `#enquiry-form` to a backend route / Supabase table or email service.
3. **Drop In Approved Media:**
   - Set `APPROVED_SAMPLE_LESSON.youtubeId` in `script.js` to the approved public YouTube lecture ID.
   - Populate `INSTAGRAM_REELS` in `script.js` with real `@gain.tci` Reel embed URLs or `.mp4` files under `Assets/`.
   - Populate `APPROVED_TESTIMONIALS` once client-approved reviews are received.
4. **Build Remaining Routes Using This Design System:**
   - `/courses` (full catalogue with search, university/board filters, and academic hierarchy)
   - `/courses/[slug]` (course details, module/subject/chapter breakdown, add-to-cart / buy)
   - `/cart`, `/register`, `/login` (linked from header Cart & `Get Started` CTAs)
   - `/about`, `/contact`, `/privacy-policy`, `/terms`, `/refund-policy`
   - Authenticated Student Dashboard, Razorpay checkout webhook verification, and protected Lesson Player.
