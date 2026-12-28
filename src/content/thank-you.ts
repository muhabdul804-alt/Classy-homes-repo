// Verbatim thank-you page copy — CH-COPY-1051 to CH-COPY-1053 (SRC-004 L1607–1628)
// Placeholders in brackets are populated with the visitor's submitted values.

export const THANK_YOU = {
  copyId: 'CH-COPY-1051',
  heading: 'Your Inspection Request Has Been Received',
  intro: [
    'Thank you for your interest in De Rawlings Smart Home.',
    'Your inspection request has been successfully submitted, and the Classy Homes team will review your preferred arrangements.',
  ],
  requestReferenceLabel: 'Request Reference:',
  nextSteps: {
    heading: 'What Happens Next?',
    paragraphs: [
      'Our team will contact you using your preferred contact method to discuss your request and confirm an available inspection arrangement.',
      "We'll review your preferred date, time and any specific details you've shared so we can prepare for your visit.",
    ],
  },
  preferences: {
    heading: 'Your Preferred Inspection',
    preferredDateLabel: 'Preferred Date:',
    preferredTimeLabel: 'Preferred Time:',
    attendeesLabel: 'Number of Attendees:',
    note: 'Please note: These are your requested preferences, not a confirmed appointment. Your inspection will only be confirmed after our team contacts you.',
  },
  assistance: {
    heading: 'Need Assistance?',
    text: 'Have another question or need to discuss your request?',
    whatsappLabel: 'Continue the conversation with Classy Homes.',
    whatsappPrefix: 'WhatsApp:',
    perryCta: 'Speak to Perry',
    perrySupport: 'Talk to the developer directly.',
  },
  secondaryAction: {
    copyId: 'CH-COPY-1053',
    label: 'Return to De Rawlings',
    closing: 'We look forward to helping you explore the property.',
  },
} as const;
