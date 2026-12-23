# CLAAPS Technology & Services Website

Production-ready Next.js (App Router, TypeScript, Tailwind CSS) website for **CLAAPS Technology & Services** with zero paid APIs or external CMS dependencies.

## Repository

- **GitHub:** https://github.com/krishnaheman/ClaapsWebsitev3.git
- **Default Branch:** `main`

## Quick Start

```bash
npm install
npm run dev
```

Verification commands:

```bash
npm run lint
npx next typegen && npx tsc --noEmit
npm run build
```

## Local FAQ Chatbot Behavior

The global chatbot widget (`src/components/chatbot/ChatbotWidget.tsx`), mounted in `src/app/layout.tsx`, runs **100% locally** with zero paid API calls:

- Reads structured entries from `src/content/chatbotFaq.ts` (categories: AI Solutions, Voice Agents, RAG & Knowledge Search, Workflow Automation, Demo Requests, Security & Privacy).
- Shows **dynamic related questions** matching user input inside the search box (`role="combobox"` / `role="listbox"`) with `ArrowUp`, `ArrowDown`, `Enter`, and `Escape` keyboard support.
- Displays one-click **suggested question chips** when the input is empty or focused, plus **related follow-up chips** linked via `relatedIds`.
- If no local FAQ matches, returns a safe fallback directing the user to `/contact`.
- Respects `prefers-reduced-motion` and preserves footer clearance so links remain accessible.

## Client-Side PII Redaction Rules

Before any user message is stored in React state or rendered in the chat transcript, `redactPii()` in `src/components/chatbot/ChatbotWidget.tsx` masks:

| Data Type | Mask Applied |
| --- | --- |
| Email addresses | `[email redacted]` |
| API keys / tokens (`sk-`, `pk_live_`/`pk_test_`, `AKIA`, `AIza`, `ghp_`, `xox*-`, `Bearer` tokens) | `[api key redacted]` |
| Card-like digit sequences (13–19 digits with optional spaces/dashes) | `[card redacted]` |
| Phone numbers (7–15 digits, local or international formats) | `[phone redacted]` |

The chatbot never sends user input to `/api/contact` or any external endpoint.

## Placeholders Requiring Team Leader Approval Before Launch

- [ ] **Company contact details** in `.env.example` / `.env.local`: replace `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_COMPANY_EMAIL` (`hello@claaps.example.com`), and `NEXT_PUBLIC_COMPANY_PHONE` (`+91-00000-00000`).
- [ ] **AI Solutions catalogue** (`src/content/solutions.ts`): review all 6 entries currently marked `Draft` / `Illustrative`, replace `TBD (pilot)` / `Scoped per team` placeholders, and approve final descriptions, deliverables, and timelines.
- [ ] **Case studies** (`src/content/capabilities.ts`): replace the 3 illustrative draft scenarios (`isIllustrative: true`, `TBD` impact values) with approved client case studies and verified metrics.
- [ ] **Capabilities & Industries copy** (`src/content/capabilities.ts`): confirm draft capability highlights, industry descriptions, and approved tech ecosystem list.
- [ ] **Chatbot FAQ answers** (`src/content/chatbotFaq.ts`): approve final wording for scoping, timelines, pricing guidance, and security commitments.
- [ ] **Contact delivery integration** (`src/app/api/contact/route.ts`): decide on a production notification target (e.g., `CONTACT_WEBHOOK_URL` or SMTP in server-only env vars) and configure rate limiting / hosting firewall if needed.
- [ ] **Brand asset & legal footer copy**: confirm final resolution of `public/brand/claaps-logo.png`, location label (`India • Global Delivery`), and any required privacy/terms links.
