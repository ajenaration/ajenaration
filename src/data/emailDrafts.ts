const createEmailDraft = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const inquiryEmailDrafts = {
  partnership: createEmailDraft(
    'collab@ajenaration.com',
    'Partnership idea',
    `Hi Ayana,

I’d like to explore a partnership.

Company or brand:
Product, tool, or setup:
Who we want to reach:
The story or idea we have in mind:
Timing:
What success would look like:

Thanks,
[Your name]`
  ),
  opportunity: createEmailDraft(
    'work@ajenaration.com',
    'Developer Advocate or Backend role',
    `Hi Ayana,

I’m reaching out about a role.

Company or team:
Role and job link:
What makes this opportunity a fit:
Timing:

Thanks,
[Your name]`
  ),
  other: createEmailDraft(
    'collab@ajenaration.com',
    'A note for Ayana',
    `Hi Ayana,

I’d like to get in touch about:

A little context:
Timing:
What would be a helpful next step?

Thanks,
[Your name]`
  ),
  technicalStory: createEmailDraft(
    'collab@ajenaration.com',
    'Technical story idea',
    `Hi Ayana,

I came across your Technical Story Brief and would like to talk about:

The idea or question:
Who it could help:
Timing:

Thanks,
[Your name]`
  )
} as const;

export type InquiryType = keyof typeof inquiryEmailDrafts;
