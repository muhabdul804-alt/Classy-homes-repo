// Verbatim GDE copy — CH-COPY-1033 to CH-COPY-1042 (SRC-004 L1–80)
// Status per DOC-002: GDE COPY STATUS (introduction, cards and skip action).
// Do not rewrite, shorten or paraphrase. SPIN labels are never displayed.

export const GDE_INTRO = {
  eyebrow: 'A MORE RELEVANT PROPERTY EXPERIENCE',
  headline: "Before You Explore De Rawlings, What's Bringing You Here?",
  subheadline:
    'Your reason for considering a property can influence what matters most in your decision. Choose the situation that best describes you to explore a short guide relevant to your goals.',
  supportingText:
    "Not sure, or would rather explore immediately? You can skip this step and go straight to the property.",
} as const;

export interface GdeCard {
  copyId: string;
  title: string;
  narrative: string[];
  cta: string;
}

export const GDE_CARDS: GdeCard[] = [
  {
    copyId: 'CH-COPY-1034',
    title: 'BUYING A HOME FOR MY FAMILY',
    narrative: [
      'Finding a home for your family involves more than choosing a property that looks attractive.',
      "You need a place that suits your household's needs, gives everyone the right kind of space and supports the way your family wants to live. But when property descriptions, layouts and actual finishing don't always tell the full story, it becomes difficult to know whether a property is genuinely suitable.",
      'Choosing the wrong property can mean spending considerably more time and money adapting to a home that never really met your requirements.',
      'Explore De Rawlings and evaluate its layout, features and available configurations to see whether it could be the right fit for your family.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1035',
    title: 'UPGRADING MY LIFESTYLE',
    narrative: [
      'Sometimes, your current living environment no longer reflects the lifestyle you want.',
      'You may be looking for greater convenience, more functional spaces, better-integrated technology or a home that better supports your everyday routines.',
      'But finding a property that genuinely delivers those things can be difficult when listings focus on attractive descriptions without showing how the property actually works.',
      'You deserve to understand what you\'re getting before deciding whether an upgrade is worthwhile.',
      'Explore the smart-home features, living spaces and property experience at De Rawlings to see whether it aligns with the standards you\'re looking for.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1036',
    title: 'BUYING FROM OUTSIDE NIGERIA',
    narrative: [
      'Buying property in Nigeria while living abroad can be challenging.',
      'You may not be able to visit whenever you want, independently observe every detail or coordinate each part of the transaction yourself.',
      'And when you\'re making a substantial purchase from a distance, relying entirely on photographs, messages or verbal assurances can leave important questions unanswered.',
      'What you need is a clearer understanding of the property, an opportunity to arrange appropriate physical and legal verification, and a transaction process that allows you to make informed decisions.',
      'Explore De Rawlings and learn about the property, its features and the process for arranging an inspection and discussing a purchase.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1037',
    title: 'PURCHASING FOR INVESTMENT',
    narrative: [
      'When purchasing property as an investment, the decision should go beyond how attractive the property looks.',
      'You need to understand the acquisition cost, the potential rental market, recurring expenses and the financial implications of owning the property.',
      'Without comparable market information and realistic assumptions, it becomes difficult to determine whether the numbers support the investment.',
      'A better decision starts with evaluating the property and the market opportunity together.',
      'Explore De Rawlings, examine its available configurations and discover the investment information available to help you assess its suitability.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1038',
    title: 'RELOCATING TO PORT HARCOURT',
    narrative: [
      'Relocating to a new city involves more than finding somewhere to live.',
      'You need to understand the neighbourhood, accessibility, property options and the practical arrangements that will shape your everyday experience.',
      "When you're unfamiliar with the local property market, comparing options and determining what is suitable can become another challenge in an already demanding relocation process.",
      'What matters is finding a property that fits your circumstances and understanding what living there would actually involve.',
      'Explore De Rawlings and evaluate its location, features and available arrangements as part of your relocation decision.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1039',
    title: 'EXPLORING PROPERTY FOR MY BUSINESS',
    narrative: [
      'When an organisation needs residential accommodation for employees or executives, the decision involves more than finding available houses.',
      'You may need to consider the number of units required, their location, furnishing, maintenance arrangements, occupancy requirements and the commercial terms of acquiring or leasing them.',
      'Without understanding these requirements together, it can be difficult to determine whether a property arrangement is suitable for the organisation.',
      'The first step is to establish what your organisation needs and evaluate whether the available property arrangement can meet those requirements.',
      "Explore De Rawlings and contact Classy Homes to discuss your organisation's accommodation requirements.",
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1040',
    title: 'REFERRING SOMEONE WHO MAY BE INTERESTED',
    narrative: [
      'Sometimes, you know someone who is looking for a property even when you\'re not looking to buy one yourself.',
      'They may be searching for a family home, considering a lifestyle upgrade or exploring a property purchase in Port Harcourt.',
      'If you know someone who could be interested in De Rawlings, you may be able to introduce them to Classy Homes.',
      'Explore the property first so you can understand what is being offered and decide whether someone in your network may find it relevant.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CH-COPY-1041',
    title: 'SOMETHING ELSE',
    narrative: [
      'Your reason for exploring a property doesn\'t always fit neatly into a predefined category.',
      'You may have a particular requirement, be considering several possibilities or simply want to understand what De Rawlings has to offer before deciding whether it\'s relevant to you.',
      'That\'s completely fine.',
      'Explore the property at your own pace, examine the available information and contact Classy Homes if you have a question or a specific requirement.',
    ],
    cta: 'Explore the Property',
  },
  {
    copyId: 'CPD-013',
    title: 'LOOKING TO LEASE A PROPERTY',
    narrative: [
      'You may be relocating to Port Harcourt, working nearby, looking for a home close to your workplace, or arranging accommodation for professional staff or a corporate team.',
      'If buying is not the right step for you at the moment, leasing may be worth exploring. Consider whether the property suits your intended use and occupancy, whether the location and facilities work for your circumstances, and whether the total costs and proposed terms are appropriate.',
      'De Rawlings is available for lease, subject to a suitable offer and agreed terms. Organisations may enquire about leasing all available units together for staff or corporate accommodation.',
      'Explore the property and contact Classy Homes directly to discuss your intended use, preferred lease period and proposed offer.',
    ],
    cta: 'Explore De Rawlings Leasing',
  },
];

export const GDE_SKIP = {
  copyId: 'CH-COPY-1042',
  label: 'Skip & Explore De Rawlings',
} as const;
