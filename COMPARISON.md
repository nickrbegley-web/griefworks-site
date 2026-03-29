# Comparison: griefworks-site.vercel.app vs www.griefworks.com

## Context

The Next.js site at `griefworks-site.vercel.app` is a rebuild of the original Framer-based site at `www.griefworks.com`. This comparison identifies content parity gaps, missing pages, broken links, and design differences to guide the Next.js site toward production readiness.

**Note:** Direct browser access to both sites was blocked (403/network errors). The comparison is based on full source code analysis of the Next.js site and web search data for the live site.

---

## 1. Page Structure Comparison

| Page | Live Site (griefworks.com) | Next.js (Vercel) | Status |
|------|--------------------------|-------------------|--------|
| Homepage | `/` | `/` (src/app/page.tsx) | Exists - content aligned |
| Get Support / Pricing | `/get-support` | `/get-support` (src/app/get-support/page.tsx) | Exists - content aligned |
| Blog | `/blog/*` (e.g. `/blog/is-there-a-right-way-to-grieve`) | `/resources` (src/app/resources/page.tsx) | Partial - 4 article stubs with no actual content, no individual article pages |
| Assessment / Survey | `survey.griefworks.com/checkin` (separate subdomain) | `/assessment` (src/app/assessment/page.tsx) | Exists - simplified version (1 question vs full survey) |
| Free Live Sessions | Hosted at `illumeapps.com/griefworks/free-live-sessions/` | `/free-live-sessions` (src/app/free-live-sessions/page.tsx) | Exists - hardcoded dates from April/May 2025 (now stale) |
| Sleep Meditation | Not confirmed on live site | `/sleeping-meditation` (src/app/sleeping-meditation/page.tsx) | Next.js only - audio placeholder |
| First Step to Healing | Referenced on homepage as post-assessment reward | `/first-step-to-healing` (src/app/first-step-to-healing/page.tsx) | Exists - audio placeholder |
| Thank You | Likely exists | `/thank-you` (src/app/thank-you/page.tsx) | Placeholder |
| Subscription Complete | Likely exists | `/subscription-complete` (src/app/subscription-complete/page.tsx) | Placeholder |
| Privacy Policy | Likely exists | `/privacy-policy` (src/app/privacy-policy/page.tsx) | Placeholder text |
| Terms | Likely exists | `/terms` (src/app/terms/page.tsx) | Placeholder text |

---

## 2. Missing Pages in Next.js Site

These pages are linked in the Header or Footer but **do not exist**:

| Route | Linked From | Priority |
|-------|------------|----------|
| `/how-it-works` | Header nav, Footer | **High** - primary nav link |
| `/about` | Header nav | **High** - primary nav link |
| `/live-sessions` | Header nav | **High** - Header links here but page is at `/free-live-sessions` |
| `/julia-samuel` | Footer | Medium |
| `/testimonials` | Footer | Medium |
| `/faqs` | Footer | Medium - FAQ exists on /get-support but not standalone |
| `/grief-assessment` | Footer | Medium - exists at `/assessment` but footer links wrong path |
| `/money-back-guarantee` | Footer | Low |
| `/contact` | Footer | Low |
| `/privacy` | Footer | Low - exists at `/privacy-policy` but footer links wrong path |

**Critical issue:** 3 of 4 header nav links point to non-existent pages (`/how-it-works`, `/live-sessions`, `/about`; only `/resources` works).

---

## 3. Content Parity Analysis

### Homepage

| Element | Live Site | Next.js | Match? |
|---------|-----------|---------|--------|
| Hero heading | Similar messaging about not being alone | "I'm here to support you. You don't need to go through this alone." | Close match |
| 94% stat | "94% of members report feeling better" | "94% of the time people report feeling better" | Slight wording difference |
| 28 sessions | Confirmed | Confirmed | Match |
| 60+ tools | "60+ tools" mentioned | "60+ emotional relief tools" in value table | Match |
| Julia bio | 35+ years, VP BACP, MBE, Founder Patron Child Bereavement UK, Prince William Royal Patron | 35+ years, Former VP BACP, MBE, Godmother to Prince George | Different claims (Founder Patron vs Godmother) |
| Monthly Q&A | Confirmed | Confirmed | Match |
| Weekly groups | Confirmed | "Healing Circles (weekly groups)" | Match |
| 1-to-1 counsellors | Confirmed | Confirmed | Match |
| 8 pillars of strength | Mentioned on live site | Not mentioned in Next.js | **Missing** |
| Testimonials | "truly life changing", "unravel complexities", "like a good friend" | Similar testimonials with matching themes | Close match |
| Newsletter | Confirmed | Confirmed | Match |

### Get Support Page

| Element | Live Site | Next.js | Match? |
|---------|-----------|---------|--------|
| Pricing | £29/month, £348/year | £29/month, £348/year | Match |
| 30-day guarantee | Confirmed, email for refund | 4-step guarantee process | Match (expanded) |
| Digital + Live support split | Confirmed | Self-Paced Healing + Human Connection | Match |
| Value comparison table | Not confirmed on live | 8 items totaling £290/month | Next.js addition |
| Julia credentials | 35+ years, VP BACP, bestselling author | 35+ years, VP BACP, bestselling author, Founder Child Bereavement UK | Close match |

### Assessment

| Element | Live Site | Next.js | Match? |
|---------|-----------|---------|--------|
| Location | Separate subdomain (survey.griefworks.com) | Built-in at /assessment | Different architecture |
| Flow | "3-minute Grief Assessment" | 3-step: welcome → 1 question → results | **Simplified** - only asks "Who are you grieving?" |
| Post-assessment | "First Step to Healing" meditation | Meditation offer card + Get Support CTA | Similar intent |

### Blog / Resources

| Element | Live Site | Next.js | Match? |
|---------|-----------|---------|--------|
| Structure | `/blog/*` with full articles | `/resources` with 4 stub cards | **Incomplete** |
| Content | Full articles (e.g., "Is There a Right Way to Grieve?") | Excerpt-only cards, no article detail pages | **Missing article pages** |
| Article topics | "Right Way to Grieve" confirmed | Different topics: Grief & Infertility, What is Grief?, Complicated Grief, Grief vs Depression | **Different articles** |

---

## 4. Design & UX Differences

| Aspect | Live Site (Framer) | Next.js | Gap |
|--------|-------------------|---------|-----|
| Images | Full photography (Julia portrait, lifestyle images) | **No images** - uses placeholders ("Article image", "Photo of Julia Samuel") and initials (JS, NB) | **Critical** |
| Platform | Framer (hosted) | Next.js 16 + Tailwind CSS 4 on Vercel | Architectural change |
| Color palette | Not fully confirmed | Sage #7C9A82, Cream #FFF8F0, Warm Grey #6B6B6B, Gold #C4A35A | Appears aligned |
| Typography | Not fully confirmed | Playfair Display + Inter | Appears aligned |
| Audio players | Likely functional for meditations | Placeholder ("Audio player coming soon") | **Non-functional** |
| External links | Real Stripe/payment integration, app store links | `href="#"` placeholders on CTAs like "Try Now", "Sign up for free" | **Non-functional** |
| Session dates | Presumably current | Hardcoded April/May 2025 dates | **Stale** |

---

## 5. Broken Links & Non-functional Elements

### Header Navigation (src/components/Header.tsx)

- `/how-it-works` - **404** (page doesn't exist)
- `/live-sessions` - **404** (page exists at `/free-live-sessions`)
- `/resources` - Works
- `/about` - **404** (page doesn't exist)

### Footer Navigation (src/components/Footer.tsx)

- `/how-it-works` - **404**
- `/grief-assessment` - **404** (exists at `/assessment`)
- `/live-sessions` - **404** (exists at `/free-live-sessions`)
- `/faqs` - **404** (FAQ exists in /get-support only)
- `/about` - **404**
- `/julia-samuel` - **404**
- `/testimonials` - **404**
- `/privacy` - **404** (exists at `/privacy-policy`)
- `/money-back-guarantee` - **404**
- `/contact` - **404**

### Non-functional CTAs

- "Try Now" buttons on pricing → `href="#"`
- "Sign up for free now" on live sessions → `href="#"`
- "Register in the app" → `href="#"`
- Newsletter forms → `action="#"` (no backend)
- "Read more" on resource articles → `href="#"`
- Free meditation CTA on homepage → `/meditation` (**404**, should be `/first-step-to-healing`)

---

## 6. Recommended Implementation Plan

### Phase 1: Fix Critical Navigation (High Priority)

**Files to modify:**
- `src/components/Header.tsx` - Fix nav links to point to existing pages
- `src/components/Footer.tsx` - Fix footer links to correct paths
- `src/app/page.tsx` line 44 - Fix `/meditation` → `/first-step-to-healing`

Specific fixes:
1. Header: `/live-sessions` → `/free-live-sessions`
2. Footer: `/grief-assessment` → `/assessment`
3. Footer: `/privacy` → `/privacy-policy`
4. Homepage: `/meditation` → `/first-step-to-healing`

### Phase 2: Create Missing Core Pages (High Priority)

**New files to create:**
- `src/app/how-it-works/page.tsx` - Programme explanation page
- `src/app/about/page.tsx` - About page (Julia + Nick bios, mission)

### Phase 3: Fix Link Mismatches & Add Redirects (Medium Priority)

Either create the missing pages or update footer links:
- `/julia-samuel` - Could redirect to `/about` or create dedicated page
- `/testimonials` - Could redirect to homepage testimonials section
- `/faqs` - Could redirect to `/get-support#faq`
- `/contact` - Simple contact page with feedback@griefworks.com
- `/money-back-guarantee` - Could redirect to `/get-support#pricing`

### Phase 4: Content Gaps (Medium Priority)

- Add "8 pillars of strength" content to homepage or programme overview
- Create individual blog/article pages under `/resources/[slug]`
- Update stale session dates in `/free-live-sessions`
- Add real images to replace all placeholders
- Reconcile Julia bio discrepancies (Godmother claim vs Founder Patron)

### Phase 5: Functional Integration (Lower Priority)

- Connect payment/subscription CTAs to real Stripe endpoints
- Implement newsletter form submission (email service integration)
- Add audio player for meditation pages
- Connect assessment to real survey or expand question set

---

## 7. Summary

The Next.js rebuild has **strong content parity** on the homepage and pricing page, but suffers from:

- **10+ broken navigation links** (most header/footer links are 404s)
- **No images** (all placeholders)
- **No functional CTAs** (payment, newsletter, audio all placeholder)
- **Missing core pages** (/how-it-works, /about)
- **Incomplete blog/resources** (stubs only, no article detail pages)
- **Stale dates** on live sessions

The highest-impact fix is **Phase 1** (navigation link corrections) as it requires minimal effort but eliminates the most user-facing broken experiences.
