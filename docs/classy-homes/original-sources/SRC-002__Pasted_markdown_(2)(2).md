**First prompt:**

We are planning a complete multi-page real estate acquisition website for Classy Homes, a Nigerian real estate brand.

The immediate commercial objective is to market and sell the remaining units of De Rawlings Smart Home, a six-unit residential development in Rumuibekwe Housing Estate, Port Harcourt, Rivers State.

The longer-term objective is to establish a reusable website and organic acquisition foundation for Classy Homes' wider real estate services.

IMPORTANT: We are using Plan mode to design and validate the entire website before implementation. Do not build or modify the website yet.

I will provide the website architecture, page structures, copy, interactions, conversion mechanisms, tracking requirements and design decisions progressively.

Your responsibilities are to:

1. Understand and maintain the complete website architecture.
2. Identify missing technical requirements and contradictions.
3. Explain how each requested interaction can be implemented.
4. Identify technical limitations, browser constraints and potential tracking problems.
5. Recommend implementation approaches that preserve the intended user experience and commercial objectives.
6. Maintain consistency across pages and shared components.
7. Distinguish confirmed requirements from assumptions and unresolved implementation questions.
8. Update the consolidated implementation plan as new specifications are provided.

The website will include a Guided Decision Entry (GDE) before the relevant acquisition pages. Visitors can identify their buyer type and situation or skip the optional guidance and continue.

The GDE is an intentional relevance mechanism and should not be removed or bypassed for organic, referral or paid visitors.

We will design each page with four connected layers:

- Page structure and content hierarchy.
- Persuasive copy and content presentation.
- Conversion mechanisms and qualification logic.
- Tracking and attribution.

The website will also use shared components, including a universal header and footer, sticky header behaviour where appropriate, reusable accordion components, modal forms, conversion tracking utilities and consistent responsive design.

Do not assume that a conventional real estate website structure is sufficient. Follow the specifications I provide.

For now, help us establish the master technical architecture and identify the information you need as we progressively provide the detailed specifications.

Do not implement anything until we explicitly approve the consolidated plan.



**SECOND POMPT:**

Update the existing Classy Homes master website plan with the following De Rawlings Smart Home property-page requirements.

Do not implement anything yet.

## 1. De Rawlings page media architecture

The property page will have two primary media placements.

A. Hero:

- A guided property tour video is the main visual element of the hero.
- Use a responsive video player.
- Display a poster image before playback.
- Do not autoplay with sound.
- Support video progress and completion tracking.
- Optimise video loading for mobile devices and slower connections.

B. Feature cards:

- Relevant property feature cards should include actual property photographs.
- Each card should have a media frame, headline, short experience-led description and expandable supporting content.
- Photographs should show actual property spaces and features.
- Until real images are supplied, use clearly labelled placeholders.
- Do not substitute unrelated stock images.

The page does not require additional decorative image galleries or unrelated media sections.

## 2. Property page content architecture

The De Rawlings page contains:

1. Hero / Guided Property Tour.
2. Buyer Identity and Aspiration.
3. Property Overview Narrative.
4. Property Experience and Features.
5. Location and Neighbourhood.
6. Property Configurations and Customisation.
7. Pricing and Purchase Information.
8. Investment Opportunities.
9. Why Classy Homes?
10. Transaction Assurance Experience.
11. Guided Property Inspection.
12. FAQs.
13. Find De Rawlings / Interactive Map.
14. Active Marketing and Availability.
15. Referral Partner Programme.

The page copy is being developed separately and will be supplied in full.

## 3. Expandable content behaviour

Use a reusable single-open accordion/card component.

- The first card in a group opens automatically when the section first enters the viewport.
- Only one card in a group can remain open at a time.
- Opening another card closes the previously open card.
- The visitor can close the currently open card.
- Do not repeatedly auto-open cards after the visitor has interacted with them.
- Preserve the visitor's chosen state while they remain on the page.
- Keep the main persuasive headline and introductory copy visible.
- Expandable content should not be necessary to understand the main message.

## 4. Inspection qualification

The property page has one primary form conversion: Book an Inspection.

The form should be a multi-step modal with:

- Personal/contact information.
- Buyer type and intended use.
- Preferred property package.
- Purchase timeframe.
- Funding readiness.
- Decision-making role.
- Preferred inspection date/time.
- Additional relevant requirements.

The questions should qualify purchase readiness without unnecessarily discouraging legitimate prospects.

On successful submission:

- Store the lead.
- Associate the lead with its GDE answers and available attribution history.
- Generate a Lead ID.
- Record the form submission event.
- Redirect to `/gde/property/thank-you`.
- Fire the primary inspection conversion event on the thank-you page.
- Record form submission separately for diagnostic purposes.

## 5. WhatsApp and call conversion tracking

Do not create separate website pages for WhatsApp or call transitions.

The original CTA click should be recorded as a diagnostic event, not as a conversion.

The implementation should monitor browser visibility/page lifecycle behaviour.

When a visitor clicks WhatsApp or Call:

- Record the CTA click.
- Detect when the property page becomes hidden or the browser begins an external application handoff.
- Start a 5-second verification window.
- If the visitor returns to the property page before 5 seconds, cancel the pending conversion.
- If the visitor remains away for the full 5 seconds, record the relevant external handoff conversion.

Events:

-

```
whatsapp_handoff_conversion
```

1.

```
call_handoff_conversion
```

These events indicate a verified handoff attempt, not proof that a message was sent or a phone conversation completed.

Implement duplicate-event protection and test behaviour across mobile browsers.

## 6. Attribution

Preserve the GDE and campaign attribution information throughout the visitor journey.

Record the visitor's available GDE selections, skip status, campaign parameters, page interactions, CTA events and form activity.

On form submission, associate eligible pre-submission activity with the generated Lead ID.

Do not treat GDE skip as a qualification failure.

## 7. Investment content

The property page will explain two potential investment pathways:

- Long-term residential letting.
- Furnished executive/corporate accommodation.

It will also communicate the possibility of engaging Classy Homes for letting, property marketing and tenant sourcing.

Do not invent guaranteed returns or rental income projections.

The exact service scope and commercial terms remain subject to client validation.

## 8. Property urgency

Include an active-marketing and availability section.

The property is marketed by Classy Homes and other real estate partners.

The copy should explain that there is no exclusive reservation merely because someone has expressed interest and encourage interested buyers to progress to inspection.

Do not use artificial countdowns or unverified claims of imminent sale.

Update the master plan and identify any technical questions or contradictions.



**THIRD PROMPT:**



Before receiving the next De Rawlings page specification, I need you to correct and reconcile several interpretations in your existing master technical plan.

Do not implement anything. Update your understanding of the requirements and identify the changes to your previous plan.

### 1. Guided Decision Entry

The GDE is the initial entry experience before the relevant acquisition pages.

Visitors can identify their buyer type and situation, or skip the questions and continue.

Important distinctions:

- Skipping does not mean a visitor is unqualified.
- A visitor who skips must still receive the complete page content.
- Do not create a restricted or inferior "unqualified" version of the property page.
- GDE answers should be recorded and carried forward where permitted.
- Visitors should be able to change their answers.
- Do not assume that every page section requires dynamic personalisation.
- The GDE remains part of the entry journey for paid, organic and referral traffic. Do not create alternative routes that bypass it.

### 2. Conversion architecture

Do not treat every CTA click as a conversion.

For the De Rawlings property page, there are three conversion paths:

A. Inspection booking:

- Opens a multi-step inspection qualification form.
- On successful submission, creates a lead record.
- Redirects to `/gde/property/thank-you`.
- The thank-you page view fires the primary inspection conversion event.
- The form submission is also recorded separately for diagnostics.

B. WhatsApp:

- Opens WhatsApp directly.
- Do not create a separate website transition page.
- The initial button click is diagnostic only.
- Monitor browser visibility/page lifecycle behaviour.
- If the property page becomes hidden and remains hidden for five seconds, register a WhatsApp handoff conversion.
- If the visitor returns before five seconds, cancel the pending conversion.

C. Phone call:

- Opens the device dialler using the supplied business number.
- Do not create a separate website transition page.
- Apply the same five-second external-handoff verification logic.
- Record the handoff as call intent, not a confirmed completed conversation.

These external handoff events must have duplicate-event protection and be tested on mobile browsers.

### 3. Lead capture

The website may use shared form infrastructure and database architecture, but different pages and conversion objectives require different qualification forms.

For De Rawlings, the primary form is an inspection qualification form.

Do not introduce unit-specific reservation forms or a property reservation system unless explicitly approved.

Buyer and seller assessments will be specified separately for their respective pages.

### 4. Property availability and reservations

The property is actively marketed by Classy Homes and other real estate partners.

There is no exclusive reservation simply because someone has expressed interest.

Do not introduce a reservation feature, artificial countdown or claims about imminent sale.

### 5. Property content and media

The De Rawlings property page will have two primary media placements:

- Guided property tour video in the hero.
- Actual property photographs attached to relevant feature cards.

Use clearly labelled placeholders until actual media is supplied. Do not use unrelated stock images.

### 6. Expandable content

Use a reusable single-open accordion/card interaction.

- The first card opens automatically when its section first enters the viewport.
- Only one card in a group can remain open.
- Opening another closes the previous one.
- Visitors can close the currently open card.
- Do not repeatedly auto-open cards after the visitor has interacted.
- Keep the main persuasive message visible outside the expandable content.

### 7. Tracking and attribution

Clicks, handoffs, form submissions and completed inspections are different events.

Preserve available campaign attribution and GDE interaction history.

A lead's eligible pre-submission activity should be associated with its Lead ID when the visitor submits a form.

Do not treat an anonymous visitor as a known lead before voluntary submission.

### Your task

Reconcile these requirements with your original master technical architecture.

Show:

1. Which previous assumptions have changed.
2. The corrected interpretation.
3. Any remaining technical questions or limitations.

Do not implement anything.





**FOURTH PROMPT:**\
\
**DWK / CLASSY HOMES — DE RAWLINGS PAGE ARCHITECTURE, UX & INTERACTION SPECIFICATION**

We are now moving to the next stage of the De Rawlings Smart Home website planning process.

The previous reconciliation established the corrected master architecture. This prompt now provides the page-specific structure, UX, visual arrangement and interaction requirements for the De Rawlings property page and its preceding Guided Decision Entry (GDE) experience.

IMPORTANT: We are still in PLAN MODE. Do not implement, modify files, create database tables, or begin building the website. Your task is to incorporate this specification into the master implementation plan, identify any technical dependencies, and present the resulting architecture for review.

Do not independently redesign, simplify, remove or reinterpret the specified funnel logic.



---



## 1. PROJECT OBJECTIVE

Build a conversion-oriented property acquisition journey for De Rawlings Smart Home, marketed by Classy Homes.

The journey begins with the Guided Decision Entry page, continues to the De Rawlings property page, and ends with an inspection-request thank-you page after successful form submission.

The immediate objective is to generate qualified inspection requests and provide the sales team with enough context to conduct relevant follow-up.

This is not a generic real estate website template.

The design must support the specific persuasion architecture, visitor experience, content hierarchy and conversion objectives described below.

The page must balance:

- Emotional relevance.
- Property understanding.
- Clear presentation of actual features.
- Buyer confidence.
- Transactional clarity.
- Frictionless access to inspection requests.

Do not optimise only for visual appearance. Every major section and interaction must serve a defined purpose in the buyer journey.

## 2. CONFIRMED PROPERTY INFORMATION

Property: De Rawlings Smart Home.

Address: 16B Bori Road, Rumuibekwe Housing Estate, Port Harcourt, Rivers State, Nigeria.

Development:

- Six four-bedroom duplex units in total.
- Two units occupied.
- Four units currently remaining, according to the property manager.
- Solar installation for all units.
- Smart-control installations.

Previously supplied property information also includes:

- Alexa-enabled smart-home functions.
- Automated garage.
- Smart kitchen and appliances.
- Walk-in closets.
- Water-treatment arrangements.
- Interior finishes and wall cladding.
- Furnishing options.
- Facility-management support for fittings and repairs.

The exact specifications of these features will be supplied or confirmed in the copy stage.

Do not invent technical specifications, distances, capacities, performance guarantees or unverified capabilities.

Do not describe the property as providing uninterrupted 24/7 electricity unless the relevant technical details have been confirmed.

Purchase information supplied by the seller:

- Fully fitted: ₦300 million.
- Fully furnished: ₦350 million.

The property page will use these details in the relevant sections.

## 3. URL ARCHITECTURE

Use these exact routes:

GDE page:\
`/gde`

De Rawlings property page:\
`/de-rawlings`

Inspection thank-you page:\
`/gde/de-rawlings/thank-you`

The intended journey is:

`/gde` → `/de-rawlings` → inspection form → `/gde/de-rawlings/thank-you`

Visitors may skip GDE questions and proceed to the property page.

Skipping does not mean disqualification, and it must never restrict access to the property page or its content.

Preserve the available GDE answers and interaction history as the visitor proceeds.

There must be no hidden or restricted version of the property page.

## 4. GDE — REUSABLE ENTRY ARCHITECTURE

The GDE should be designed as a reusable mechanism, not a one-off De Rawlings questionnaire.

It will eventually serve:

- Property buyers.
- Property sellers.
- Other relevant Classy Homes acquisition journeys.

For now, plan the GDE as a standalone page with reusable structural components.

Its purpose is to establish buyer type, current situation and relevant context before the visitor reaches the property page.

It should:

- Introduce the guided experience.
- Ask a sequence of relevant, concise questions.
- Allow the visitor to select answers.
- Allow changes to previous answers.
- Allow visitors to skip questions.
- Preserve completed answers.
- Record whether the GDE was completed, partially completed or skipped.
- Pass available context to the next page.

Do not implement dynamic page personalisation unless a later specification explicitly requires it.

The GDE must not create a feeling that visitors are being screened or denied access.

Its experience should feel like a useful guided introduction.

The architecture must allow buyer-specific and seller-specific question sets to be added later without rebuilding the entire GDE mechanism.

## 5. DE RAWLINGS PROPERTY PAGE STRUCTURE

Build the page in this exact content order:

1. Hero / Guided Property Tour.
2. Buyer Identity & Aspiration.
3. Property Overview Narrative.
4. Property Experience & Features.
5. Location & Neighbourhood.
6. Property Configurations & Customisation.
7. Pricing & Purchase Information.
8. Investment Opportunities.
9. Why Classy Homes & Transaction Assurance.
10. Guided Property Inspection.
11. Active Marketing & Availability.
12. FAQs.
13. Final Conversion.
14. Referral Partner Programme.

Do not rearrange these sections without approval.

### SECTION 1 — HERO / GUIDED PROPERTY TOUR

The primary visual is the actual guided property tour video.

The video should be presented as the central hero media element, not as a small button separate from the hero.

Requirements:

- Responsive video player.
- Poster image before playback.
- No autoplay with sound.
- Accessible playback controls.
- Lightweight loading.
- Clear visual hierarchy.
- Mobile-first layout.

The hero also includes:

- Property name.
- Primary headline.
- Supporting statement.
- Relevant verified property facts.
- Primary CTA: Book an Inspection.
- Secondary CTA: WhatsApp.
- Direct call option where appropriate.

The guided tour should be the dominant visual introduction to the property.

Do not use unrelated stock photography.

Until actual property media is supplied, use clearly labelled placeholders.

### SECTION 2 — BUYER IDENTITY & ASPIRATION

This section should appear immediately after the hero.

Its purpose is emotional and aspirational relevance.

It should help visitors recognise whether the property represents the kind of home, lifestyle, achievement or investment they want.

This is not a basic property suitability checklist.

The section should communicate distinct aspirations relevant to:

- Family homeowners.
- Professionals and executives.
- Returning Nigerians and diaspora buyers.
- Property investors.

The main persuasive message must be visible.

Supporting narratives may be presented through expandable content if required for readability.

### SECTION 3 — PROPERTY OVERVIEW NARRATIVE

This section introduces the development and the experience it offers.

The copy will be supplied separately.

The narrative is somewhat long, so use a progressive disclosure layout:

- Display a meaningful opening portion by default.
- Keep enough text visible for visitors to begin reading without interacting.
- Place the remaining narrative inside an expandable continuation.
- Use a clear arrow or expand indicator.
- Make it obvious that more of the narrative is available.

Avoid hiding the entire narrative behind a generic button.

### SECTION 4 — PROPERTY EXPERIENCE & FEATURES

This section must use an image-led expandable feature-card architecture.

Each feature is its own mini-section/card.

Card structure:

1. Actual photograph of the relevant property feature.
2. Visible experience-oriented headline.
3. Clear expand/collapse indicator.
4. Expandable supporting copy describing the experience and its practical value.

Example:

Photograph of the kitchen.

Visible headline:\
"Make everyday kitchen activities more convenient."

Expandable area:\
The detailed kitchen experience and supporting property information.

Apply this structure to the relevant features, including:

- Solar installation.
- Smart-home controls.
- Automated garage.
- Kitchen.
- Walk-in closets.
- Water-treatment arrangements.
- Interior finishes.
- Flexible living spaces.
- Furnishing options.

The precise final feature list and copy will be supplied separately.

Do not invent or substitute photographs.

Each photograph must correspond to the feature being described.

At the beginning of the section, include a short, engaging instruction explaining that visitors can explore the cards to discover more about each feature.

Accordion behaviour:

- Each feature card can expand.
- Only one feature card may be expanded at a time within this section.
- The first card automatically expands when the section enters the viewport.
- Once the visitor interacts with this group, automatic opening must stop.
- Visitors can close an expanded card.
- The visible headline and image must remain present when expanded.

### SECTION 5 — LOCATION & NEIGHBOURHOOD

This section must explain the property's address and the relevance of the surrounding neighbourhood.

Use expandable content groups for relevant neighbourhood categories, such as:

- Schools and education.
- Healthcare.
- Shopping and everyday conveniences.
- Recreation and leisure.
- Transport and connectivity.

The visible card should communicate the category and its relevance.

The expandable area should contain the supporting explanation and named amenities where appropriate.

Add a short instruction explaining that visitors can explore the neighbourhood categories to see more.

Place a compact interactive map directly beneath the Location & Neighbourhood content.

The map must not become a separate section near the bottom of the page.

Use the confirmed property address and an accurate map pin when supplied.

Do not invent exact travel times or distances.

### SECTION 6 — PROPERTY CONFIGURATIONS & CUSTOMISATION

Explain the four-bedroom duplex configuration and any confirmed options for alternative space arrangements.

The section should be visually clear and easy to understand.

Use images or diagrams only when they represent actual property layouts or verified possibilities.

Do not invent floor plans.

### SECTION 7 — PRICING & PURCHASE INFORMATION

Present the two purchase packages clearly:

- Fully fitted: ₦300 million.
- Fully furnished: ₦350 million.

The section should make the difference between the two packages understandable.

Present other confirmed purchase conditions transparently.

Avoid duplicating the detailed transaction-assurance explanation from Section 9.

### SECTION 8 — INVESTMENT OPPORTUNITIES

Present two possible rental pathways:

1. Long-term residential rental.
2. Furnished executive or corporate accommodation.

Explain how Classy Homes may support property marketing, letting and tenant sourcing, subject to confirmation of the exact service scope.

Do not promise rental income, occupancy, guaranteed returns or investment performance.

The purpose is to help investors understand sensible possible routes for using the property as an investment.

### SECTION 9 — WHY CLASSY HOMES & TRANSACTION ASSURANCE

This is one combined section with two distinct parts.

Part A: Why Classy Homes?

Explain why a buyer should engage Classy Homes and the value the brand brings to the purchase experience.

Part B: Transaction Assurance.

Explain the proposed transaction-support mechanism, including:

- Seller-side legal representation.
- Independent legal representation for the buyer.
- Review of ownership and title documentation.
- Purchase agreement and documented obligations.
- Payment and transfer process.
- Handover.

Keep the two parts visually distinct but within one overall section.

Do not repeat the entire pricing or payment section here.

Any proposed capability that has not yet been operationally confirmed must be identified for validation before public launch.

### SECTION 10 — GUIDED PROPERTY INSPECTION

Explain the importance of physically inspecting the property.

The section should communicate that photographs and videos introduce the development, but an in-person inspection allows a prospective buyer to examine the actual spaces, finishes, features and installations.

Primary CTA:\
Book an Inspection.

The inspection qualification form will be specified separately.

### SECTION 11 — ACTIVE MARKETING & AVAILABILITY

Place this section immediately before FAQs.

The property is marketed by Classy Homes and other real estate partners.

The message should explain:

- The property is actively marketed.
- Expressing interest does not reserve a unit.
- Availability should be confirmed with the team.
- Interested buyers should arrange an inspection and progress through the purchase process.

Do not use countdown timers, fabricated scarcity or unsupported claims that a unit is about to sell.

Availability information must be easy to update.

The currently supplied position is six units in total, two occupied and four remaining, subject to final verification before publication.

### SECTION 12 — FAQs

Use a nested accordion.

Level 1: Topic groups.

Level 2: Individual questions within each topic.

Topic groups:

- Property & Suitability.
- Legal & Documentation.
- Pricing & Payment.
- Completion & Ownership.
- Communication & Remote Purchase.
- Investment & Rental Potential.

Behaviour:

- Only one topic group open at a time.
- Only one question open at a time within the active topic.
- Opening another topic closes the previous topic.
- Closing a topic closes its active question.
- The first topic may automatically open when the FAQ section enters view.
- Automatic opening stops after user interaction.

### SECTION 13 — FINAL CONVERSION

Present the three approved conversion paths:

1. Book an Inspection.
2. WhatsApp.
3. Call.

Do not introduce other competing conversion forms.

The inspection form is the primary conversion mechanism.

WhatsApp and call are direct external contact paths.

### SECTION 14 — REFERRAL PARTNER PROGRAMME

Present the referral programme as a secondary opportunity for visitors who may know prospective buyers.

Do not let it compete visually with the primary inspection CTA.

Its detailed operation will be specified separately.



---



## 6. GLOBAL ACCORDION AND PROGRESSIVE DISCLOSURE RULES

This is a critical part of the design.

We are deliberately using progressive disclosure to preserve the depth of the page's content without forcing visitors to read large blocks of text all at once.

Do not solve the text-heavy problem by deleting meaningful content or replacing detailed explanations with generic summaries.

Instead, use:

- Image-led feature cards.
- Expandable narrative cards.
- Neighbourhood category cards.
- Expandable transaction-process explanations.
- A progressive narrative continuation.
- Nested FAQ accordions.

Each accordion section must have its own independent state.

Opening a card in one section must not close an expanded card in another section.

For each group:

- Only one card opens at a time.
- The visitor can close the active card.
- The first card automatically opens when the section enters view.
- Once the visitor interacts with that group, automatic opening stops.
- The primary section message remains visible without opening the cards.

Use suitable microcopy to communicate that additional information is available.

Possible examples:

- "Explore each feature."
- "Discover what makes up the experience."
- "Open a card to explore the neighbourhood."
- "There's more to this story."

Do not repeat identical instructions mechanically across every section.

Use appropriate visual cues, including arrows, chevrons or expansion indicators.

The interaction must be accessible by keyboard and screen readers.

### IMPORTANT: FAQ ACCORDION IS A SEPARATE COMPONENT

The nested FAQ behaviour must not be confused with the single-level feature and neighbourhood accordion groups.

Implement them as reusable but appropriately configured components.



---



## 7. GLOBAL DESIGN DIRECTION

The design should communicate premium residential property without relying on generic luxury templates.

Use:

- Strong typography.
- Clear spacing.
- Restrained visual hierarchy.
- Large, authentic property imagery.
- Elegant section transitions.
- Strong mobile responsiveness.
- Consistent CTA styling.
- Readable text widths.
- Clear expandable-content indicators.

The Classy Homes brand identity and actual brand colours/logo will be supplied or confirmed separately.

Do not invent a new logo or substitute generic property stock photography.

The overall design should feel sophisticated, credible and easy to navigate.

Avoid:

- Excessive decorative animations.
- Heavy visual clutter.
- Repeated generic luxury slogans.
- Large uninterrupted walls of text.
- Overly complex navigation.
- Multiple competing CTAs.
- Unnecessary pop-ups.



---



## 8. CONVERSION PATH PLACEHOLDERS

The inspection form, thank-you page and detailed tracking will be specified in subsequent planning stages.

For now, create the architectural dependencies for:

Primary CTA:\
Book an Inspection → inspection qualification modal.

WhatsApp:\
Direct WhatsApp handoff.

Phone:\
Direct phone handoff.

Do not create intermediate WhatsApp or phone transition pages.

Do not treat a button click as a completed conversion.

The exact handoff verification and event tracking rules will be provided in the tracking specification.



---



## 9. REUSABILITY AND FUTURE WEBSITE ARCHITECTURE

The page must be designed using reusable components where appropriate.

Components likely to be reusable include:

- Hero layout.
- Property feature card.
- Expandable content card.
- Neighbourhood category card.
- CTA group.
- Pricing package card.
- Nested FAQ accordion.
- Inspection modal shell.
- Trust/process explanation block.

However, do not force every section into one generic component if their content and interaction requirements differ.

The GDE should also be architected for future reuse on the Buyer and Seller pages.

The immediate implementation priority is De Rawlings, but avoid technical decisions that would make future reuse unnecessarily difficult.



---



## 10. PLAN-MODE OUTPUT REQUIRED

After incorporating this specification, return:

1. The updated GDE architecture.
2. The updated De Rawlings page architecture.
3. The proposed component hierarchy.
4. The section-by-section visual and interaction plan.
5. The independent accordion-group architecture.
6. The URL and navigation flow.
7. Technical dependencies and implementation considerations.
8. Any genuine conflicts or missing information that could affect implementation.
9. A clear list of assumptions that still require approval.

Do not rewrite the supplied content strategy into a generic real estate website plan.

Do not implement anything.

Do not invent missing property information.

Wait for the subsequent copy, qualification, tracking and post-submission specifications before finalising the complete implementation plan.


