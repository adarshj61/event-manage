# Amar Art and Work — Official Website

Official multi-page website for **Amar Art and Work** (360° Event & Marketing Solutions, Bihar, India — serving all over Bihar).

---

## Technology Stack

- **React 19** + **Vite 6** (JavaScript / JSX)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **GSAP 3 + ScrollTrigger + `@gsap/react`**
- **Lucide React**

---

## Setup & Commands

```bash
# Install dependencies
npm install

# Run local development server (includes built-in /api/enquiry SMTP middleware)
npm run dev

# Or run frontend and standalone API server separately
npm run dev:all
npm run server

# Build production bundle
npm run build

# Run production server (serves built dist/ + /api/enquiry SMTP endpoint)
npm start
```

### Contact Form SMTP Configuration

Copy `.env.example` to `.env` (or edit `.env`) and fill in your SMTP credentials:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (`true` for port `465`, `false` for `587`)
- `SMTP_USER`, `SMTP_PASS`
- `SMTP_FROM_NAME`, `SMTP_FROM`, `SMTP_TO`
- `SMTP_SEND_AUTOREPLY` (`true` to send confirmation emails to the enquirer)

---

## Folder Structure

```text
src/
  assets/
    images/              # Real event production, cultural, exhibition & recognition photography
  components/
    common/              # Navbar, Footer, Layout, Button, SectionBadge, PageHero, SectionHeading, Preloader
    forms/               # EnquiryForm (client-side validation & copyable proposal brief summary)
    home/                # Editorial homepage sections with GSAP ScrollTrigger choreography
  context/
    ProposalContext.jsx  # State linking Budget Planner -> Proposal Enquiry Form
  data/
    company.js           # Centralised brand details, Bihar coverage & core values
    content.js           # Process steps, government capabilities, FAQs & planner options
    media.js             # Centralised image imports & metadata
    navigation.js        # Header & footer links
    projects.js          # Portfolio projects across event & campaign categories
    services.js          # Detailed data for all 9 services & service detail pages
    trust.js             # Team profiles, awards & recognition, client sectors & delivery standards
  hooks/
    useDocumentMeta.js   # Route-specific document titles & meta descriptions
  pages/                 # Home, About, Team, Awards, Services, ServiceDetails, OurWork,
                         # ProjectDetails, GovernmentEvents, ClientsReviewsPage, Contact, NotFound
  styles/
    index.css            # Colour tokens, typography scale, masks & duotone utilities
  App.jsx                # Route definitions & lazy loading
  main.jsx               # Entry point
```

---

## Available Routes

- `/` — Homepage
- `/about` — Company positioning, working approach, team & recognition overview
- `/team` — Leadership & operations team
- `/awards` — Awards & recognition gallery with lightbox
- `/services` — Overview of all nine services
- `/services/:slug` — Individual service detail pages
- `/our-work` — Filterable portfolio wall across all categories
- `/our-work/:slug` — Portfolio project detail pages with keyboard-accessible lightbox
- `/government-events` — Government & institutional event capabilities
- `/clients-reviews` — Client sectors served & delivery standards
- `/contact` — Proposal enquiry form, Bihar coverage map & FAQs
