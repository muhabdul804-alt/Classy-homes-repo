// Verbatim email copy and approved subjects.
// Visitor acknowledgement body — CH-COPY-1055 (SRC-004 L1633–1649).
// Approved subjects — CH-COPY-1060 (SRC-005 L658–662).
// PENDING (D-class): pairing of the visitor body with its approved subject is not
// yet confirmed. Hold publication of the visitor email until confirmation.
// PENDING (E-class): the internal notification email BODY is genuinely missing
// (SRC-004 L1050). Only its approved subject and recipient are known. Never
// invent the body; the notification remains inactive until the user supplies it.

export const EMAIL_SUBJECTS = {
  copyId: 'CH-COPY-1060',
  visitor: "We've Received Your De Rawlings Inspection Request",
  internal: 'New De Rawlings Inspection Request — {{lead_reference}}',
} as const;

export const VISITOR_EMAIL_BODY = {
  copyId: 'CH-COPY-1055',
  lines: [
    'Hello {{first_name}},',
    'Thank you for your interest in De Rawlings Smart Home.',
    "We've successfully received your inspection request.",
    'Your Request Reference: {{request_reference}}',
    'Your Inspection Preferences',
    'Preferred Date: {{preferred_date}}',
    'Preferred Time: {{preferred_time}}',
    'Number of Attendees: {{attendee_count}}',
    'Our team will review your request and contact you through your preferred contact method to discuss and confirm an available inspection arrangement.',
    'Please remember that your selected date and time are preferences, not a confirmed appointment.',
    'If you have any additional questions or need assistance before then, you can reach Classy Homes through the contact options below.',
    'WhatsApp: {{whatsapp_contact}}',
    'Speak to Perry: {{perry_phone_contact}}',
    'Thank you for considering De Rawlings Smart Home.',
    'Kind regards,',
    'Classy Homes',
    'Building Luxury. Creating Timeless Value.',
  ],
} as const;

export const INTERNAL_NOTIFY_RECIPIENT = 'classyroofing.co@gmail.com';
