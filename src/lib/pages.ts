type Card = { title: string; body: string };
type Page = { title: string; description: string; eyebrow: string; intro: string; cards: Card[]; notice?: { title: string; body: string }; cta?: { label: string; href: string } };

export const pages: Record<string, Page> = {
  technology: {
    title: 'A connected approach to tinnitus assessment.', eyebrow: 'Technology',
    description: 'Explore the intended HermoHealth workflow and its validation priorities.',
    intro: 'HermoHealth is developing a workflow that links structured assessment information, proposed sound planning and follow-up records. The intended design keeps professional review central.',
    cards: [
      { title: 'Assessment information', body: 'Bring relevant findings into a consistent record for professional review.' },
      { title: 'Sound planning', body: 'Explore a structured way to document and review possible personalized sound options. A qualified professional remains responsible for decisions.' },
      { title: 'Follow-up', body: 'Keep a longitudinal record to support discussion and review of next steps.' },
      { title: 'Validation priorities', body: 'Measurement accuracy and repeatability, clinical usability, safety and data protection. These are evaluation priorities, not established performance results.' }
    ], cta: { label: 'Request a demo', href: '/contact?intent=demo' }
  },
  'care-program': {
    title: 'From assessment to follow-up.', eyebrow: 'Care program',
    description: 'Learn about the proposed clinician-led tinnitus care workflow.',
    intro: 'The proposed care workflow is designed to help clinicians and patients discuss tinnitus more consistently. It is not a standalone treatment program or a substitute for medical care.',
    cards: [
      { title: '01 · Assess', body: "Organize relevant information about the patient's experience and professional findings." },
      { title: '02 · Review and plan', body: 'Discuss appropriate options with the treating professional.' },
      { title: '03 · Manage', body: 'Follow the guidance provided by that professional.' },
      { title: '04 · Follow up', body: 'Review documented changes and consider next steps together.' }
    ], cta: { label: 'Explore the clinician workflow', href: '/clinicians' }
  },
  clinicians: {
    title: 'A workspace for hearing-care professionals.', eyebrow: 'For clinicians',
    description: 'Discuss a prototype demo or potential validation pilot with HermoHealth.',
    intro: 'HermoHealth aims to connect assessment documentation, clinician-reviewed planning and follow-up. We are interested in understanding where current workflows create unnecessary work or fragmented information.',
    cards: [
      { title: 'Explore a pilot', body: 'We welcome conversations with clinics interested in reviewing the concept, identifying workflow needs and discussing a suitable validation plan.' },
      { title: 'Before clinical investigation', body: 'Any clinical investigation would depend on appropriate approvals and an agreed protocol.' }
    ], cta: { label: 'Discuss a pilot', href: '/contact?intent=pilot' }
  },
  evidence: {
    title: 'Evidence guides development.', eyebrow: 'Science and evidence',
    description: 'Understand the distinction between tinnitus research and HermoHealth product validation.',
    intro: 'Tinnitus research is an important starting point. Evidence about existing care approaches does not establish the performance or effectiveness of HermoHealth.',
    cards: [
      { title: 'What we intend to evaluate', body: 'Consistency of measurements; comparison with appropriate reference methods; clinical usability; safety and privacy; meaningful outcomes under a suitable study design.' },
      { title: 'Current status', body: 'Product-specific clinical benefit has not been established in the materials supporting this website. We are developing a validation pathway and welcome research discussions.' }
    ], cta: { label: 'Discuss research collaboration', href: '/contact?intent=research' }
  },
  patients: {
    title: 'Understanding your tinnitus care options.', eyebrow: 'For patients',
    description: 'Learn about the intended role and limits of the HermoHealth platform.',
    intro: 'Tinnitus can affect people in different ways. HermoHealth is being developed to support a clinician-led care process, not to diagnose tinnitus or provide individual medical advice through this website.',
    cards: [{ title: 'Talk with a professional', body: 'A hearing-care professional can help you understand your options and whether further assessment is appropriate.' }],
    notice: { title: 'Please keep health details private', body: 'Do not submit symptoms, medical records or other health information through our website contact form.' },
    cta: { label: 'Learn about the care approach', href: '/care-program' }
  },
  about: {
    title: 'Making tinnitus care easier to understand and review.', eyebrow: 'About HermoHealth',
    description: 'Learn about the mission and current development status of HermoHealth.',
    intro: 'Our mission is to develop clinician-led digital tools that connect assessment, sound planning and follow-up. We value clinical responsibility, clear evidence, accessibility and practical collaboration.',
    cards: [{ title: 'Our intended starting point', body: 'Finland is our intended initial market and validation environment. We aim to learn from hearing-care professionals and research organizations before broader commercialization.' }],
    cta: { label: 'Explore collaboration', href: '/research' }
  },
  research: {
    title: "Let's investigate what works.", eyebrow: 'Research and partnerships',
    description: 'Explore potential research collaboration and validation questions for HermoHealth.',
    intro: 'We welcome discussions with hearing-care professionals, researchers and health technology testbeds about measurement repeatability, clinical workflow, usability and appropriate clinical evaluation.',
    cards: [{ title: 'From question to protocol', body: 'Potential collaboration begins with a shared question, a feasibility review and a protocol that addresses safety, ethics and applicable regulatory requirements. No existing partnership is implied.' }],
    cta: { label: 'Discuss research collaboration', href: '/contact?intent=research' }
  }
};
