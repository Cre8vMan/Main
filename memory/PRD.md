# Positive Energy Church — Landing Page PRD

## Project Overview
- **Client**: Positive Energy Church
- **Domain**: positiveenergychurch.com
- **Launch**: June 2026
- **Tagline**: High Spirits. Deep Roots. Total Love.
- **Type**: Pure frontend one-page landing site (no backend)

## Architecture
- **Framework**: React (CRA/CRACO) — ported from provided Vite source files
- **Styling**: Custom CSS with CSS custom properties (no Tailwind classes in components)
- **Fonts**: Montserrat (headings/brand) + Open Sans (body) via Google Fonts
- **Icons**: lucide-react
- **Logo**: User-provided JPEG hosted on Emergent CDN

## Brand Colors
| Token          | Hex       |
|----------------|-----------|
| charcoalBlack  | #2B2B2B   |
| darkerBlack    | #1E1E1E   |
| peGold         | #C9A227   |
| goldLight      | #D4AE42   |
| goldPale       | #FBF5E6   |

## Implemented Sections (in order)
1. **Navigation Bar** — Fixed, glass blur, logo, 5 nav links, gold "Join The Beat" CTA, mobile hamburger menu
2. **Hero** — Full-viewport, logo image prominent, eyebrow, H1, 2 CTAs, service time line, watermark + glow effects
3. **Stats Strip** — 3 cards (60%+, 1B+, 70%) with gold numbers
4. **Why PE Church** — Split grid: mission copy + founder quote card (italic gold)
5. **Seven Pillars** — 7 icon cards (Kindness, Service, Wisdom, Gratitude, Integrity, Community, Growth)
6. **Live Services** — Schedule table (Sat/Sun rows) + Watch card with CTA buttons
7. **Join The Beat** — 6-step numbered list + form (First Name, Email, Source dropdown, Submit)
8. **Membership Tiers** — 3 tier cards (Free / $20+/mo Most Popular / $79/qtr Deep Dive)
9. **Give** — Amount selector ($5/$10/$20/$50/Other) + Stripe placeholder CTA
10. **Shop** — #WearYourFrequency merch card with logo
11. **Footer** — Logo, brand name, tagline, nav links, copyright © 2026

## Key Design Decisions
- Gold border-top accent on all cards
- Scroll-reveal animations (IntersectionObserver) on all cards/sections
- Hero watermark (large faded logo) + radial gradient glow
- Fixed navbar with backdrop blur (glass morphism)
- Actual brand logo JPEG used throughout (navbar, hero, footer, merch card)

## Form Behavior
- Join form: local confirmation only (no webhook yet)
- Success message: "Welcome to The Beat! Check your email for your free eBook."
- Webhook integration: placeholder — replace with Make.com/Zapier URL when ready

## Files Modified
- `/app/frontend/src/App.js` — Complete landing page (all components)
- `/app/frontend/src/App.css` — Complete design system
- `/app/frontend/public/index.html` — Title, meta description, Google Fonts

## Implementation Notes (from client)
1. Replace Stripe `href="https://stripe.com"` with live Stripe Checkout URL
2. Replace join form `submitJoin` with POST to Make.com/Zapier webhook
3. Add YouTube/Facebook live links to Watch Live buttons when channels ready
4. Shop section "Shop Now" → link to Printful/Shopify store when ready

## Testing Results
- Test run: iteration_1.json
- Success rate: 95% (frontend)
- All critical functionality working

## P0 (Done)
- All 11 sections implemented
- Responsive design (desktop + mobile)
- Join form with local confirmation
- Membership tier cards with pricing
- Give section with amount selector

## P1 (Future)
- Connect join form to Make.com/Zapier webhook
- Replace Stripe placeholder with live Checkout link
- Add YouTube/Facebook embed/link for Watch Live
- Add real shop URL (Printful/Shopify)
- Add social media links to footer

## P2 (Future)
- Analytics tracking
- SEO meta tags / OG images
- Additional pages (About, Blog, etc.)
