# CH-TRACKER-005 — Copy Placement Map

Maps every approved Copy ID (DOC-002) to its placement in the codebase. The
content files under `src/content/` are the single rendering source; this map
records WHERE each block lives and its DOC-002/SRC provenance as cited in the
file headers. Any DOC-002 item marked pending is NOT placed anywhere and is
listed in Part B. This map is updated whenever copy placement changes.

## Part A — Placed copy (verified placements)

| Copy ID(s) | Content | Placement | Source citation |
|---|---|---|---|
| CH-COPY-1001 to CH-COPY-1032 | De Rawlings property page, all fourteen sections in locked order | `src/content/property.ts` rendered by `src/pages/PropertyPage.tsx` | SRC-003 L13–795 |
| CH-COPY-1033 to CH-COPY-1042 | Guided Discovery Experience (GDE) situations and flow | `src/content/gde.ts` rendered by `src/pages/GdePage.tsx` | SRC-004 L1–80 |
| CH-COPY-1043 to CH-COPY-1050 | Five-stage inspection modal (all stage copy, labels, validation text) | `src/content/inspection-form.ts` rendered by `src/components/InspectionModal.tsx` | SRC-004 L1482–1604 |
| CH-COPY-1051 to CH-COPY-1053 | Thank-you page (heading, intro, next steps, preferences, assistance) | `src/content/thank-you.ts` rendered by `src/pages/ThankYouPage.tsx` | SRC-004 L1607–1628 |
| CH-COPY-1055 | Visitor email acknowledgement body (dormant until Resend configured) | `src/content/emails.ts` | SRC-004 L1633–1649 |
| CH-COPY-1057 (+ sub-ids) | WhatsApp prefilled messages per conversation context | `src/content/whatsapp.ts` | SRC-004 L1654–1678 |
| CH-COPY-1058 | Speak to Perry CTA | `src/content/whatsapp.ts` | SRC-004 L1735–1737 |
| CH-COPY-1059 | Named neighbourhood amenities (six categories) | `src/content/amenities.ts` | SRC-004 L2253–2277 |
| CH-COPY-1060 | Approved email subjects (dormant until Resend configured) | `src/content/emails.ts` | SRC-005 L658–662 |

SEO metadata (page titles, meta descriptions, JSON-LD) is NOT copied from
DOC-002: it is neutral/descriptive text generated in `src/lib/seo.ts` plus
verbatim reuse of already-placed copy (for example the property-page heading
and first body paragraph reuse CH-COPY-1001-range strings through the same
content file). No new property facts are introduced anywhere.

## Part B — Pending copy (not placed; per-item approval required before publication)

Recorded per CE-002. Any DOC-002 block marked pending is absent from
`src/content/` by construction — the content files contain only approved
blocks. When the user approves a pending item, it is added to the relevant
content file with its Copy ID and this map gains a Part A row.

## Verification rule

Before reporting copy complete, each Part A row is checked by reading the
content file against DOC-002 section by section. The result of the latest
verification is recorded in the test register (CH-TRACKER-006) under the
Copy-ID verification entry.
