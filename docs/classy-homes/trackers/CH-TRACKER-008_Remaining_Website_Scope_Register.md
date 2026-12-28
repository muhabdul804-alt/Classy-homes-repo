# CH-TRACKER-008 — Remaining Original Website Scope Register

Items from the original website scope that are NOT implemented in the
first-release build, each with the authority for its exclusion. Nothing here
is silently dropped: each row names its governing basis (DOC-005 §3.2
exclusions, DOC-004 §8 not-authorised list, or an external dependency).

## Dormant by first-release boundary (DOC-005 §3.2 / DOC-004 §8)

| # | Item | Governing basis | Current posture |
|---|---|---|---|
| 1 | Referral workflow module | DOC-004 REQ-049 boundary | Not activated; no code paths exposed |
| 2 | Transaction/completion workflow module | DOC-004 REQ-049 boundary | Not activated |
| 3 | AI recommendations and advanced automation | DOC-004 REQ-050 deferred | Not activated |
| 4 | Growth Intelligence five-level analytic views in UI | First-release boundary; data captured for later activation | Event/journey data persists; views deferred |
| 5 | Campaign attribution hierarchy display | First-release boundary | Attribution persisted; display deferred |

## Dormant pending external dependency (never blocks; D-refs to CH-TRACKER-003)

| # | Item | Dependency | Current posture |
|---|---|---|---|
| 6 | WhatsApp live handoff + five-second verification test | D-01 verified number | Buttons render disabled; no unverified destination published |
| 7 | Visitor + internal email dispatch | D-02 Resend key/domain | Copy and subjects in place (CH-COPY-1055/1060); dispatch dormant |
| 8 | Map section live pin | D-03 coordinates | Quiet placeholder shown; copy preserved |
| 9 | Authentic media in property sections; storage bucket activation | D-04 logo/media | Honest placeholders; storage deliberately not provisioned |
| 10 | Staff allowlist population | D-05 account emails | authorized_accounts empty by design |
| 11 | Property facts, availability and occupancy claims publication | D-06 verified facts | Held back; JSON-LD limited to neutral organisation schema |
| 12 | Privacy/legal wording finalisation | D-07 approved wording | Consent state captured; retention wording pending |

## Dormant pending user decision

| # | Item | Decision ref |
|---|---|---|
| 13 | Seven global Admin quick-create actions | Q-02 — undefined in archive; not invented |
| 14 | Migration-history cleanup of 12 legacy rows | Q-01 — destructive; approval required |

## Completion rule

An item leaves this register only when its dependency is supplied or the user
authorises activation, the corresponding build/test work is done and verified,
and the change is recorded in CH-TRACKER-007.
