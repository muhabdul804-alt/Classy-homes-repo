// Verbatim inspection modal copy — CH-COPY-1043 to CH-COPY-1050 (SRC-004 L1482–1604)
// Status per DOC-002: proposed copy integrated with approved five-stage architecture.

export const MODAL_INTRO = {
  copyId: 'CH-COPY-1043',
  heading: 'Arrange a Visit to De Rawlings',
  paragraphs: [
    'Interested in experiencing De Rawlings Smart Home in person?',
    'Tell us a little about what you\'re looking for and your preferred inspection arrangements. This will help the Classy Homes team understand your requirements and prepare for your visit.',
    'The form takes you through five short stages.',
    'Please note: Submitting this request does not confirm an inspection appointment. Our team will contact you to review your preferred arrangements and confirm an available time.',
  ],
  button: 'Begin Inspection Request',
} as const;

export const STAGE_1 = {
  copyId: 'CH-COPY-1044',
  heading: "Let's Start with Your Details",
  supportingText: 'How can the Classy Homes team reach you regarding your inspection request?',
  fields: {
    fullName: { label: 'Full Name', placeholder: 'Enter your full name' },
    phone: { label: 'Phone Number', placeholder: 'Enter your phone number' },
    email: { label: 'Email Address', placeholder: 'Enter your email address' },
    preferredContactMethod: {
      label: 'Preferred Contact Method',
      options: ['Phone Call', 'WhatsApp', 'Email'],
    },
  },
  button: 'Continue',
} as const;

export const STAGE_2 = {
  copyId: 'CH-COPY-1045',
  heading: 'What Brings You to De Rawlings?',
  supportingText: 'Understanding what you\'re looking for helps us make your inspection more relevant.',
  selectLabel: 'Select one:',
  options: [
    'A Home for My Family',
    'A Lifestyle Upgrade',
    'Relocating to Port Harcourt',
    'A Holiday or Second Home',
    'An Investment Property',
    'Corporate or Executive Accommodation',
    'Looking to Lease a Property',
    "I'm Still Exploring",
    'Something Else',
  ],
  somethingElse: {
    optionalField: "Tell us a little more.",
    placeholder: "Briefly describe what you're looking for.",
  },
  button: 'Continue',
} as const;

export const STAGE_3 = {
  copyId: 'CH-COPY-1046',
  heading: 'Which Property Option Interests You?',
  supportingText: 'Let us know which arrangement you\'d like to explore.',
  selectLabel: 'Select one:',
  options: [
    'Fully Fitted — \u20A6300 Million',
    'Fully Furnished — \u20A6350 Million',
    'Either Option',
    "I'd Like to Discuss the Options",
  ],
  leasingOptions: [
    'I am interested in leasing one unit.',
    'My organisation is interested in leasing multiple units.',
    'I would like to discuss the available leasing arrangements.',
  ],
  leasingAdditionalQuestion: {
    label: 'What would you like the team to know about your leasing requirements?',
    placeholder: 'Tell us your intended use, occupancy needs, preferred lease period and proposed offer.',
  },
  additionalQuestion: {
    label: 'What would you particularly like to inspect or understand about the property?',
    placeholder: "Tell us about any features, spaces or details you'd like the team to pay attention to.",
  },
  button: 'Continue',
} as const;

export const STAGE_4 = {
  copyId: 'CH-COPY-1047',
  heading: 'A Little More About Your Plans',
  supportingText: 'These questions help us understand your circumstances and provide more relevant assistance.',
  questions: [
    {
      label: 'When are you considering making a purchase?',
      options: [
        'As soon as practical',
        'Within the next 1\u20133 months',
        'Within 3\u20136 months',
        'More than 6 months from now',
        "I'm still exploring my options",
      ],
    },
    {
      label: 'Which best describes your current funding position?',
      options: [
        'I have funds available for the purchase.',
        "I'm currently arranging the funds.",
        "I'm considering financing or other funding arrangements.",
        "I'm enquiring on behalf of someone else or an organisation.",
        "I'm still exploring my options.",
      ],
    },
    {
      label: 'How comfortable are you with the stated property price range?',
      options: [
        'It is within my budget.',
        'It may be suitable, depending on the final details.',
        "I'd like to discuss the pricing and available arrangements.",
        "I haven't determined my budget yet.",
      ],
    },
    {
      label: 'What is your role in the purchasing decision?',
      options: [
        "I'm the intended buyer.",
        'The decision will be made jointly.',
        "I'm representing someone else.",
        "I'm enquiring on behalf of an organisation.",
      ],
    },
  ],
  button: 'Continue',
} as const;

export const STAGE_5 = {
  copyId: 'CH-COPY-1048',
  heading: 'When Would You Like to Visit?',
  supportingText: 'Share your preferred inspection arrangements. Our team will review your request and contact you to confirm an available time.',
  fields: {
    preferredDate: { label: 'Preferred Date', placeholder: 'Select your preferred date.' },
    preferredTime: { label: 'Preferred Time', placeholder: 'Select your preferred time.' },
    attendees: { label: 'Number of Attendees', placeholder: 'How many people will attend?' },
    anythingElse: {
      label: "Anything Else You'd Like Us to Know?",
      placeholder: 'Add any additional questions or information that could help us prepare for your visit.',
    },
  },
  button: 'Submit Inspection Request',
  supportingNote: 'Your selected date and time are preferences, not a confirmed appointment.',
} as const;

export const FORM_NAV = {
  copyId: 'CH-COPY-1049',
  back: 'Back',
  continue: 'Continue',
  submit: 'Submit Inspection Request',
  submitting: 'Submitting Your Request...',
  submittingNote: 'Please wait while we process your request.',
  successHeading: 'Request Received',
  successText: 'Your inspection request has been successfully submitted.',
  errorHeading: 'Something Went Wrong',
  errorText: "We couldn't confirm your submission. Your information has been preserved. Please try again or contact our team.",
  checkingHeading: 'Checking Your Request',
  checkingText: "We're checking whether your previous submission was successfully received. Please wait.",
  validation: {
    requiredField: 'Please complete this field.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid phone number.',
    selectOption: 'Please select an option to continue.',
    invalidDate: 'Please select a valid date.',
    selectTime: 'Please select a preferred time.',
    attendees: 'Please enter the number of attendees.',
  },
} as const;

export const MODAL_CLOSE = {
  copyId: 'CH-COPY-1050',
  heading: 'Leave Your Inspection Request?',
  supportingText: 'Your entered information will be preserved within the active experience where possible. You can return to complete your request.',
  buttons: {
    continueRequest: 'Continue My Request',
    close: 'Close',
  },
} as const;
