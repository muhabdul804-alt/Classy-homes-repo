// Verbatim WhatsApp prefilled messages — CH-COPY-1057 (SRC-004 L1654–1678)
// and Speak to Perry CTA — CH-COPY-1058 (SRC-004 L1735–1737).
//
// Contact routing (SRC-004 amendment, confirmed):
// - Perry telephone: +234 803 600 5330 (verified, use for Speak to Perry / call CTAs).
// - WhatsApp destination: the user's own number — NOT YET SUPPLIED. WhatsApp
//   links must not be pointed at Perry's number. Until the number is supplied,
//   WhatsApp destinations remain inactive (render label, no href).
// - General property conversation (message 7) opens the Perry phone pathway.

export const PERRY_PHONE = '+2348036005330';
export const PERRY_PHONE_DISPLAY = '+234 803 600 5330';
export const WHATSAPP_NUMBER: string | null = null; // pending from user — never invent

export interface WhatsAppMessage {
  copyId: string;
  context: string;
  message: string;
}

export const WHATSAPP_MESSAGES: WhatsAppMessage[] = [
  {
    copyId: 'CH-COPY-1057-01',
    context: 'Discuss Available Configurations',
    message:
      'Hello Classy Homes, I\u2019m interested in De Rawlings Smart Home and would like to discuss the available property configurations and any customisation options.\nCould you please share more information?',
  },
  {
    copyId: 'CH-COPY-1057-02',
    context: 'Enquire About Fully Fitted',
    message:
      'Hello Classy Homes, I\u2019m interested in the fully fitted De Rawlings Smart Home package priced at \u20A6300 million.\nI\u2019d like to understand exactly what is included in the package and discuss the available units.\nCould you please assist?',
  },
  {
    copyId: 'CH-COPY-1057-03',
    context: 'Enquire About Fully Furnished',
    message:
      'Hello Classy Homes, I\u2019m interested in the fully furnished De Rawlings Smart Home package priced at \u20A6350 million.\nI\u2019d like to understand the furnishings and inclusions in the package, as well as the available units.\nCould you please share more details?',
  },
  {
    copyId: 'CH-COPY-1057-04',
    context: 'Ask Classy Homes a Question',
    message:
      'Hello Classy Homes, I\u2019m exploring De Rawlings Smart Home and have a question about the property.\nI\u2019d appreciate some assistance.',
  },
  {
    copyId: 'CH-COPY-1057-05',
    context: 'Enquire About Referral Programme',
    message:
      'Hello Classy Homes, I\u2019m interested in learning more about your referral programme for De Rawlings Smart Home.\nCould you please explain how the referral arrangement works and what the requirements are?',
  },
  {
    copyId: 'CH-COPY-1057-06',
    context: 'Inspection Request Follow-up — Thank-you Page',
    message:
      'Hello Classy Homes, I\u2019ve just submitted an inspection request for De Rawlings Smart Home.\nI\u2019d like to follow up on my request and discuss the inspection arrangements.\nMy request reference is {{request_reference}}.\nCould you please assist me?',
  },
  {
    copyId: 'CH-COPY-1057-07',
    context: 'General Property Conversation',
    message:
      'Hello Perry, I\u2019m interested in De Rawlings Smart Home and would like to speak with you directly about the property.\nCould you let me know when you\u2019re available for a conversation?',
  },
];

export const SPEAK_TO_PERRY = {
  copyId: 'CH-COPY-1058',
  button: 'Speak to Perry',
  supportingText: 'Talk to the developer directly.',
} as const;

export function whatsappHref(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
