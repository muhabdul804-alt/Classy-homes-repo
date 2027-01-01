// EMAIL-BUYER-001 v0.1, package pages 68–69. Preserve wording; only substitute source placeholders.
export const buyerEmailTemplates={
 internalSubject:'New Buyer Assessment — {{name}} | {{assessment_id}}',
 internalBody:`A new Buyer Assessment has been submitted through the Classy Homes Buyer page.

Assessment reference: {{assessment_id}}

Buyer details

Name: {{name}}
Email: {{email}}
Phone: {{phone}}

Buying situation

Assessment pathway: {{pathway}}
Buying purpose: {{purpose}}
Property requirements: {{requirements}}
Preferred location: {{location}}
Budget: {{budget}}
Purchase timeline: {{timeline}}
Additional information: {{additional}}

Discovery Call booking

Booking status: Not Yet Booked
Scheduled date: Not available
Scheduled time: Not available

Submission details

Submitted: {{submitted}}
Origin page: {{origin_page}}
Origin CTA: {{origin_cta}}

View assessment record: {{record_url}}

Please review the submitted information and contact the buyer to confirm the Property Discovery Call or assist with
scheduling where no booking has been made.

This notification confirms receipt of an assessment. It does not establish qualification, engagement acceptance or a
confirmed property opportunity.

Classy Homes Buyer Assessment System

Full submitted assessment details:
{{assessment_json}}`,
 buyerSubject:"We've Received Your Buyer Assessment | Classy Homes",
 buyerBody:`Hello {{name}},

Thank you for completing the Classy Homes Buyer Assessment.

We've received the information you submitted. Our team will review your assessment to understand your property
requirements, priorities and any details that may need further clarification.

Your Property Discovery Call
The next step is a Property Discovery Call with our team.

During this conversation, we'll discuss what you're trying to achieve, clarify your requirements and explore an appropriate
way forward for your situation.

You can choose a date and time that works for you using the link below:

Book Your Property Discovery Call: {{calendly_url}}

Our team will reach out to confirm the scheduled call.

If you haven't selected a time, we'll contact you to discuss arranging one.

The purpose of the call is to understand your situation and determine what support or next steps may be appropriate.
Submitting an assessment or booking a call does not commit you to a property purchase or service engagement.

Thank you for considering Classy Homes.

Classy Homes`
};
