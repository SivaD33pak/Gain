# GAIN TCI — Unified Homepage Design & Client Implementation Specification

**Document Purpose:** Master handoff & implementation specification combining the V2 visual design system ([GAIN Commerce Institute Homepage.png](file:///d:/Projects/GAIN%20TCI/GAIN%20Commerce%20Institute%20Homepage.png)), frozen Linear MVP quality standards (`P1`, `P2`, `P4`, `P7`), and the verified **Client Brief** for **GAIN – The Commerce Institute**.  
**Brand:** GAIN – The Commerce Institute (Kerala, India)  
**Taglines:** *"Your Path to Commerce Excellence"* | *"Future Beyond Books"*  
**Lead Educator:** Sreedevi Siddarth (Commerce Faculty – CA Inter)  
**Delivery Mode:** 100% Online Live Classes ("Only Online Classes")  
**Target Audience:** Higher Secondary (`+1` & `+2` Commerce — Kerala State & CBSE) and Undergraduate Commerce (`B.Com` & `BBA` — Kerala University FYUGP, Calicut University, MG University).

---

## 1. Brand Identity, Language & Verified Contact Details

- **Primary Phone / WhatsApp:** `+91 7306372226` (`https://wa.me/917306372226`)
- **Secondary Phone:** `+91 9074350114`
- **Official Email:** `gainthecommerceinstitute@gmail.com`
- **Instagram:** `@gain.tci` (`https://www.instagram.com/gain.tci`)
- **Facebook:** `gaintci_2025`
- **Language & Bilingual Micro-Copy:** Clean, professional English UI paired with authentic Malayalam hooks (`Noto Sans Malayalam`) in hero badges, exam promos, and store highlights:
  - *"Accounting ഇനി എളുപ്പം!"*
  - *"വിജയം ഉറപ്പ്!"*
  - *"നിങ്ങൾക്ക് ടാക്സ് പഠിക്കാനോ?"*
- **Mobile-First Traffic Reality:** Most visitors arrive from Instagram's in-app mobile browser (`@gain.tci`). Prioritize fast load times, zero horizontal overflow, thumb-friendly tap targets (`>= 44px`), and a sticky mobile bottom CTA bar.

---

## 2. Visual Design System & Tokens

### 2.1 Color Palette
| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Primary Deep Navy** | `#0B2545` / `#0E2647` | Display headings, outlined buttons, announcement strip, footer background |
| **Secondary Navy** | `#13315C` | Pre-footer gradient depth, educator card framing |
| **Primary Brand Blue** | `#0B63A3` / `#1E88E5` | Primary CTA buttons, active tabs/nav underline, highlights (`GAIN.`, `commerce.`) |
| **Sky / Cyan Accent** | `#2E8BC0` / `#38BDF8` | Logo bars, subtle visual highlights, quote marks |
| **Soft Ice Blue** | `#EAF3FB` | Alternating section backgrounds, icon badge fills, testimonial surface |
| **Canvas & Off-White** | `#FFFFFF` / `#F8FAFC` | Main canvas, cards, subtle atmospheric gradients |
| **Urgency / Price Highlights** | `#FACC15` / `#F59E0B` (Gold), `#DC2626` (Crimson) | Price badges (`₹149/-`, `₹500`), `"Limited Seats"` / `"Join Soon"` tags |
| **WhatsApp Action Green** | `#16A34A` / `#25D366` | Floating WhatsApp widget, WhatsApp enquiry CTAs |
| **Body Slate** | `#4A5568` | Paragraphs, course descriptions, subtitles |

### 2.2 Typography
- **Display / Headings:** `Instrument Sans` (Bold `700`)
- **UI & Body:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
- **Malayalam Script Support:** `Noto Sans Malayalam` (ensures crisp rendering of bilingual badges across Android/iOS)
- **Logo Tagline Script:** `Dancing Script` for *"Your Path to Commerce Excellence"*

---

## 3. Site Architecture & Page Sections

### A. Announcement Bar & Sticky Navigation Header
- **Top Announcement Strip:** Editable urgency banner (e.g., *"Admissions Open: Kerala University FYUGP B.Com Exam-Oriented Revision Batches — Book Your Free Trial Class"*).
- **Sticky Navigation:** Official GAIN 4-bar logo + wordmark, section links (`Courses`, `PDF Question Banks`, `Free Demo`, `Student Reviews`, `About Educator`), `Login` (optional student portal link), and primary **"WhatsApp Us"** CTA. Mobile hamburger drawer + sticky bottom mobile CTA bar on `< 768px`.

### B. Full-Screen Hero Section
- **Height:** Full-viewport (`min-height: calc(100vh - header)`).
- **Headline:** *"Your Path to Commerce Excellence — 100% Live Online Commerce Tuition"* (`38px` mobile → `64px` desktop).
- **Subheadline:** *"Expert coaching for +1, +2, B.Com & BBA (Kerala, Calicut & MG Universities) led by Sreedevi Siddarth (CA Inter). Concept clarity, step-by-step problem solving, and exam-oriented revision."*
- **Bilingual Micro-Hook:** *"Only Online Classes • Accounting ഇനി എളുപ്പം!"*
- **Primary CTAs:**
  1. **"Book a Free Trial Class"** (scrolls smoothly to `#free-trial-form`)
  2. **"Enquire on WhatsApp"** (`https://wa.me/917306372226?text=...`)
- **Hero Visual:** Framed portrait card for **Sreedevi Siddarth (CA Inter)** with floating trust badges (*"100% Online Classes"*, *"CA Inter Faculty"*, *"Kerala University FYUGP Specialists"*). Mobile leads with text + CTAs above the fold, followed cleanly by the framed visual card.

### C. Interactive Course Catalog (Filterable Tabs)
- **Filter Tabs:** `All Courses` | `Kerala University (FYUGP)` | `Calicut & MG University` | `+1 & +2 Commerce` | `Crash & Revision Batches`
- **Courses Populated:**
  1. **B.Com Semester 1 — Accounting Principles & Standards** (`Kerala University FYUGP` | `Regular Tuition`)
  2. **B.Com Semester 2 — Financial Accounting** (`Kerala University FYUGP` | `Regular & Exam Revision Batch` | Sample revision price badge `₹500`)
  3. **B.Com Semester 3 — Corporate Accounting** (`Kerala University FYUGP` | `Regular Tuition & Hybrid Crash Course` | `"Limited Seats"` badge)
  4. **B.Com Semester 4 — Business Statistics & Company Administration** (`Kerala University FYUGP` | `Exam-Oriented Revision Class`)
  5. **B.Com Semester 5 — Fundamentals of Income Tax** (`Kerala University FYUGP` | `Last-Minute Exam-Oriented Class` | Malayalam hook *"നിങ്ങൾക്ക് ടാക്സ് പഠിക്കാനോ?"* | *"Class from the Base, All Heads of Income Covered"*)
  6. **Additional B.Com / BBA Core Subjects** — Cost Accounting, Corporate/Company Law, Auditing, Financial Management (`Kerala, Calicut & MG Universities`)
  7. **Plus One & Plus Two (+1 / +2) Commerce Tuition** — Accountancy (Introduction & Foundation), Business Studies, Economics (`Kerala State & CBSE Syllabi`)
- **Card UI:** University/Board tag, Semester/Class badge, Course Format badge, key highlights (*Complete Syllabus Coverage, Previous Year Questions, Doubt Clearing, WhatsApp Support*), and dynamic **"Enquire on WhatsApp"** button pre-filling the exact course name.
- **Runtime States (`P2.5`):** Loading skeleton, empty filter/no-courses fallback, and error/retry state supported.

### D. Digital Study Store — Exam-Oriented PDF Question Banks
- **Featured Card:** Exam-Oriented PDF Question Banks (B.Com All Semesters & +1/+2)
- **Price & Bilingual Badge:** `₹149/-` + *"വിജയം ഉറപ്പ്!"*
- **Highlights:** Covers all units & important topics; questions across all cognitive levels (*Remember, Understand, Apply, Analyze*); expected exam questions; clean & smartly organized layout.
- **CTAs:** **"Get PDF via WhatsApp"** (pre-filled WhatsApp inquiry for UPI/payment details) + **"Buy Now (UPI / Razorpay)"** action.

### E. Why Choose GAIN (5 Differentiators)
1. **Class from the Base** — Strong foundation in basic accounting concepts & journal entries.
2. **Step-by-Step Problem Solving** — Intensive exam-oriented numerical practice.
3. **Daily Study Plans & WhatsApp Support** — Structured schedules and direct faculty doubt-clearing groups.
4. **Previous Year Question Discussions** — Targeted pattern analysis and scoring techniques.
5. **Free Trial Class Available** — Experience the teaching style before enrolling.

### F. Educator Spotlight, Demo Lecture & Free Trial Lead Form
- **Educator Profile:** Sreedevi Siddarth (Commerce Faculty – CA Inter) — student-friendly, clear, and accessible teaching approach.
- **Demo Video Embed:** Responsive `16:9` lecture preview placeholder (*Corporate Accounting / Income Tax Demo Class*).
- **Free Trial Form:** Inputs for `Student Name`, `WhatsApp Number`, `Class / University & Semester`, and `Subject Needed` — formats and launches a direct WhatsApp message to `+91 7306372226` (zero backend required).

### G. Student Feedback & Exam Results
- **Testimonials:** Styled review cards reflecting verified student feedback on clarity, simple explanations, and exam confidence *(replace placeholder copy with verified student names/screenshots before launch; omit unapproved claims)*.
- **Academic Pride Banner:** Highlights `+1 / +2` board exam guidance and Kerala, Calicut & MG university exam success.

### H. Footer & Mobile/Floating Conversion Widgets
- **Floating WhatsApp Button:** Fixed bottom-right green WhatsApp button (`+91 7306372226`) with subtle pulse ring.
- **Mobile Sticky Bottom Bar (`< 768px`):** Fixed bottom dual-action bar (*"Book Free Trial"* + *"WhatsApp Us"*) for Instagram in-app browser visitors.
- **Footer:** GAIN brand lockup + taglines, quick course links, legal links (`Privacy Policy`, `Terms & Conditions`, `Refund Policy`), phone numbers (`+91 7306372226`, `+91 9074350114`), email (`gainthecommerceinstitute@gmail.com`), and social links (`@gain.tci` Instagram, `gaintci_2025` Facebook).

---

## 4. Technical & Quality Requirements
- **Dynamic WhatsApp Helper:** `https://wa.me/917306372226?text=${encodeURIComponent(message)}` wired across Hero, every Course Card, PDF Store, Free Trial Form, Sticky Bar, and Floating Widget.
- **Accessibility & Performance (`P7`):** WCAG 2.2 AA contrast, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), keyboard focus states, descriptive `alt` tags, `Noto Sans Malayalam` font loading, and zero horizontal overflow on mobile.
