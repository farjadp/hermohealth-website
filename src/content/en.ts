import type { Pages } from "./types";

const pages: Pages = {
  technology: {
    metaTitle: "Tinnitus assessment software: how it works",
    eyebrow: "Technology",
    title: "How HermoHealth is meant to work.",
    description: "How the HermoHealth workspace is meant to handle tinnitus assessment, sound plans and follow-up, and what we still have to test.",
    intro: "We are developing software that keeps assessment notes, sound plans and follow-up records in one place. A hearing-care professional reviews every step.",
    sections: [
      { kind: "steps", title: "How the information is meant to flow", items: [
        { title: "Information comes in", body: "The clinician’s findings, the person’s own description and questionnaire answers are kept in one structured record." },
        { title: "A professional reviews it", body: "The hearing-care professional checks the record, adds context and decides what matters." },
        { title: "A sound plan is discussed", body: "Possible sound options are documented together with the reason for each choice." },
        { title: "The record grows over time", body: "Each follow-up is added to the same record, so earlier decisions stay easy to find." },
      ] },
      { kind: "cards", title: "What we still need to test", items: [
        { title: "Measurement", body: "Do repeated measurements agree with each other and with an accepted reference method?" },
        { title: "Usability", body: "Can clinicians find the information they need during a normal appointment?" },
        { title: "Safety and privacy", body: "Which safeguards are needed for sound levels, personal data and access?" },
      ] },
    ],
    cta: { label: "Request a demo", href: "/contact#demo" },
  },
  "care-program": {
    metaTitle: "Tinnitus care, from assessment to follow-up",
    eyebrow: "Care program",
    title: "From assessment to follow-up.",
    description: "The tinnitus care process we propose, from the first assessment to follow-up, led by a clinician.",
    intro: "We propose a care process in which clinicians and patients can pick up the conversation where they left it. It is not a treatment program, and it does not replace medical care.",
    sections: [
      { kind: "steps", title: "Four stages, one shared record", items: [
        { title: "Assess", body: "The clinician organizes findings and records how the person describes their tinnitus." },
        { title: "Review and plan", body: "The person and the clinician discuss suitable options. The reasons are written down with the plan." },
        { title: "Manage with guidance", body: "The person follows the guidance of their own healthcare professional." },
        { title: "Follow up", body: "They look at what has changed and decide together what to do next." },
      ] },
      { kind: "cards", title: "Who does what", items: [
        { title: "The person with tinnitus", body: "Describes daily life, asks questions and takes part in decisions." },
        { title: "The clinician", body: "Assesses, explains, and remains responsible for clinical decisions." },
        { title: "HermoHealth", body: "Is meant to keep the information in order. It makes no clinical decisions." },
      ] },
    ],
    cta: { label: "Explore the clinician workflow", href: "/clinicians" },
  },
  clinicians: {
    metaTitle: "Tinnitus workspace for hearing-care professionals",
    eyebrow: "For clinicians",
    title: "A workspace for hearing-care professionals.",
    description: "A tinnitus workspace in development for hearing-care professionals. Ask us for a prototype demo or talk to us about a pilot.",
    intro: "We want to keep your assessment notes, the plan you approve and the follow-up together. First we need to learn where today’s way of working costs you time.",
    sections: [
      { kind: "cards", title: "Where it is meant to help", items: [
        { title: "Before the appointment", body: "See the earlier record and the open questions in one place." },
        { title: "During the appointment", body: "Compare what was said last time with what has changed." },
        { title: "After the appointment", body: "Keep the plan and the reasons behind it together for the next visit." },
      ] },
      { kind: "steps", title: "How a pilot could work", items: [
        { title: "Conversation", body: "We learn about your clinic, your patients and your current workflow." },
        { title: "Feasibility", body: "We check together whether the concept fits and what would have to change." },
        { title: "Agreed protocol", body: "Roles, data protection, ethics and approvals are settled before anything starts." },
        { title: "Evaluation", body: "Results are reviewed openly, including what did not work." },
      ] },
    ],
    cta: { label: "Discuss a pilot", href: "/contact#pilot" },
  },
  evidence: {
    metaTitle: "Tinnitus research and what we still test",
    eyebrow: "Science and evidence",
    title: "What has been tested, and what has not.",
    description: "What tinnitus research shows, and which questions about HermoHealth are still open.",
    intro: "Researchers have studied tinnitus and its care for decades. None of those studies shows that HermoHealth works. We still have to test that.",
    sections: [
      { kind: "table", title: "Where HermoHealth stands today", head: ["Question", "Status today", "Next step"], rows: [
        ["Do repeated measurements agree?", "Not established", "Repeat-measurement study against a reference method"],
        ["Can clinicians use it in daily work?", "Not established", "Usability sessions with fictional records"],
        ["Is it safe, and is data protected?", "Under design", "Risk and data-protection review before any pilot"],
        ["Does it benefit patients?", "Not established", "A suitable clinical study with the required approvals"],
      ] },
      { kind: "cards", title: "What general research says", items: [
        { title: "Tinnitus is common", body: "A 2022 review estimated that about 14% of adults have some form of tinnitus and about 2% have a severe form." },
        { title: "Support can help", body: "Health authorities describe counselling, cognitive behavioural therapy, hearing aids and sound therapy as options for managing tinnitus." },
        { title: "There is no definitive cure", body: "No medicine is specifically approved for tinnitus. Be careful with products that promise a cure." },
      ] },
      { kind: "sources", title: "Sources", body: ["These publications describe tinnitus in general. None of them evaluates HermoHealth. Our senior advisor Dr. Hamid Jalilvand is one of the authors of the 2024 paper."] },
    ],
    cta: { label: "Discuss research collaboration", href: "/contact#research" },
  },
  patients: {
    metaTitle: "Help with tinnitus: prepare for your visit",
    eyebrow: "For patients",
    title: "Getting help with tinnitus.",
    description: "How to prepare for a tinnitus appointment, and what HermoHealth can and cannot do for you today.",
    intro: "Tinnitus affects people in different ways. HermoHealth is being developed to support care led by a clinician. This website cannot diagnose tinnitus or give personal medical advice.",
    sections: [
      { kind: "steps", title: "Preparing for an appointment", items: [
        { title: "Notice when it bothers you", body: "Think about places and times: at work, in the evening, when you try to sleep." },
        { title: "Write down your questions", body: "A short list helps you remember what you want to ask." },
        { title: "Bring what you already have", body: "Earlier hearing tests and a list of your medicines can be useful for the professional." },
        { title: "Agree on the next step", body: "Ask what happens next and when you should come back." },
      ] },
      { kind: "notice", title: "Please keep health details private", body: ["Do not send us symptoms, medical records or other health information."] },
    ],
    cta: { label: "Read about tinnitus", href: "/tinnitus" },
  },
  tinnitus: {
    metaTitle: "Tinnitus: causes, care and when to get help",
    eyebrow: "About tinnitus",
    title: "A sound that only you can hear.",
    description: "What tinnitus is, what can cause it, how it is managed and when to seek medical help.",
    intro: "Tinnitus means hearing a sound, such as ringing, buzzing or hissing, when there is no outside source. This page gives general information from public health sources.",
    sections: [
      { kind: "cards", title: "The basics", items: [
        { title: "What it sounds like", body: "People describe ringing, humming, whistling, roaring or hissing. It can be in one ear, both ears or the head, and it can come and go." },
        { title: "What can cause it", body: "Hearing loss and loud noise are common causes. Earwax, ear infections, some medicines and head or neck injuries can also play a part. Sometimes no cause is found." },
        { title: "How it is managed", body: "If there is a treatable cause, treating it may help. Otherwise counselling, cognitive behavioural therapy, hearing aids and sound therapy are common options." },
        { title: "How to protect your hearing", body: "Lower the volume, take breaks from loud sound and use hearing protection in noisy places." },
      ] },
      { kind: "notice", title: "Get urgent medical help", body: ["Call 112 or go to emergency care if tinnitus starts after a head injury, or comes with sudden hearing loss, weakness in the face or a spinning feeling (vertigo)."] },
      { kind: "text", title: "When to book an appointment", body: ["See a doctor if tinnitus lasts longer than three months, gets worse, beats in time with your pulse, or affects your sleep, mood or concentration."] },
      { kind: "sources", title: "Sources", body: ["This page is general information. It does not replace advice from a healthcare professional."] },
    ],
    cta: { label: "Information for patients", href: "/patients" },
  },
  about: {
    eyebrow: "About HermoHealth",
    title: "Making tinnitus care easier to understand and review.",
    description: "Who we are, why we work on tinnitus care and why we are starting in Finland.",
    intro: "We build software for clinicians that keeps the assessment, the sound plan and the follow-up together.",
    sections: [
      { kind: "cards", title: "What we value", items: [
        { title: "Clinical responsibility", body: "Clinical decisions belong to the professional. Our software is there to support them." },
        { title: "Clear evidence", body: "We tell you what has been tested and what has not." },
        { title: "Access for everyone", body: "We write in plain language, and in four languages." },
        { title: "Working together", body: "We want to learn from clinicians, researchers and people who live with tinnitus." },
      ] },
      { kind: "text", title: "Why Finland", body: ["HermoHealth is being set up as a new startup in Finland by three co-founders. Finland is our intended first market and the place where we want to validate our work.", "We aim to learn from hearing-care professionals and research organizations there before we grow further."] },
    ],
    cta: { label: "Meet the team", href: "/team" },
  },
  research: {
    eyebrow: "Research and partnerships",
    title: "Let’s find out what works.",
    description: "The questions we want to study about tinnitus care software, and how researchers and clinics can work with us.",
    intro: "We would like to hear from hearing-care professionals, researchers and health technology testbeds.",
    sections: [
      { kind: "cards", title: "Questions we want to study", items: [
        { title: "Repeatability", body: "Would a second measurement agree with the first?" },
        { title: "Usability", body: "Can a clinician find the reason behind a plan?" },
        { title: "Clinical value", body: "Which changes matter to the person receiving care?" },
      ] },
      { kind: "steps", title: "From question to protocol", items: [
        { title: "A shared question", body: "We agree on one question that is worth answering." },
        { title: "Feasibility review", body: "We look at time, people, data and risks." },
        { title: "Protocol", body: "Safety, ethics and regulatory requirements are written down and approved." },
        { title: "Open review", body: "Results are discussed with everyone who took part." },
      ] },
    ],
    cta: { label: "Discuss research collaboration", href: "/contact#research" },
  },
  roadmap: {
    eyebrow: "Development roadmap",
    title: "What we plan to do, in order.",
    description: "See the planned development stages of HermoHealth, from concept to wider use.",
    intro: "This is the order in which we plan to work. Each stage depends on what we learn in the one before it, so we do not promise dates.",
    sections: [
      { kind: "steps", title: "Planned stages", items: [
        { tag: "Now", title: "Concept and prototype", body: "We design the workflow and show it with fictional records." },
        { tag: "Next", title: "Feedback from clinicians", body: "Hearing-care professionals test the concept and tell us what does not work." },
        { tag: "Next", title: "Measurement checks", body: "We compare repeated measurements and a reference method." },
        { tag: "Later", title: "Pilot in Finland", body: "A small pilot with a clinic, after the necessary approvals and agreements." },
        { tag: "Later", title: "Wider use", body: "Only if the evidence supports it and regulatory requirements are met." },
      ] },
    ],
    cta: { label: "Take part in a pilot", href: "/contact#pilot" },
  },
  faq: {
    eyebrow: "Questions and answers",
    title: "Questions and short answers.",
    description: "Short answers about HermoHealth, its status, privacy and collaboration.",
    intro: "What HermoHealth is today, and what it is not.",
    sections: [
      { kind: "faq", items: [
        { title: "What is HermoHealth?", body: "A digital workspace in development. It is intended to help hearing-care professionals organize tinnitus assessment, planning and follow-up." },
        { title: "Is it available now?", body: "No. We show the concept with fictional examples and are looking for clinicians and researchers to discuss it." },
        { title: "Does HermoHealth treat or cure tinnitus?", body: "No. We make no treatment claims. Clinical benefit has to be studied first." },
        { title: "Is it an approved medical device?", body: "No. Which rules apply depends on the final intended use, and this will be assessed before any clinical use." },
        { title: "Who makes the decisions about care?", body: "A qualified professional together with the patient. The software is meant to support that conversation." },
        { title: "Are the records on this website real?", body: "No. All cases shown here are fictional and contain no patient data." },
        { title: "Which languages will you support?", body: "This website is available in English, Finnish, Swedish and German. Languages for the platform will be decided during development." },
        { title: "How can my clinic or research group take part?", body: "Get in touch through the contact page and tell us briefly about your organization and your question." },
      ] },
    ],
    cta: { label: "Contact us", href: "/contact" },
  },
  contact: {
    eyebrow: "Contact HermoHealth",
    title: "Get in touch.",
    description: "Contact HermoHealth about a demo, a clinic pilot, research or business questions.",
    intro: "Talk to us about a demo, a clinic pilot, research or general business questions.",
    sections: [
      { kind: "cards", title: "What to tell us", items: [
        { tag: "demo", title: "Request a demo", body: "Your role, your organization and what you would like to see." },
        { tag: "pilot", title: "Discuss a pilot", body: "Your type of clinic, your current workflow and the problem you want to solve." },
        { tag: "research", title: "Research collaboration", body: "Your field, your research question and the kind of cooperation you have in mind." },
        { tag: "general", title: "General questions", body: "Business, media or other professional questions." },
      ] },
      { kind: "notice", title: "This is not a clinical service", body: ["Please do not send symptoms, diagnoses, medical records or other health information. In an emergency, call 112."] },
    ],
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy notice.",
    description: "How the HermoHealth website handles personal data.",
    intro: "This website is built to collect as little as possible. It has no accounts, no forms, no advertising and no visitor analytics.",
    sections: [
      { kind: "text", title: "Who runs this website", body: ["The website is run by the HermoHealth founding team. HermoHealth is being set up as a company in Finland. We will add the registered name, business ID and address here when they are available."] },
      { kind: "text", title: "What we do not collect", body: ["We do not set cookies and we do not use tracking tools. Fonts and images are loaded from our own website."] },
      { kind: "text", title: "Technical data", body: ["When you open a page, our hosting provider Railway processes technical data such as your IP address, the time, the page requested and your browser type. This is needed to deliver the website and keep it secure. The legal basis is our legitimate interest in running a safe website.", "The website runs on servers in the European Union. Railway is a company in the United States, so some technical data may be processed there. The data is kept only for a limited time."] },
      { kind: "text", title: "If you contact us", body: ["We use what you send us to answer you. If you write to us on LinkedIn, LinkedIn’s own privacy policy also applies. Emails to us are delivered through Cloudflare, a company in the United States. Please do not send health information."] },
      { kind: "text", title: "Your rights", body: ["You can ask for access to your personal data, and for correction, deletion or restriction. You can also object to its use. To do this, write to admin@hermohealth.com.", "You can complain to a data protection authority. In Finland this is the Office of the Data Protection Ombudsman (tietosuoja.fi)."] },
      { kind: "text", title: "Changes", body: ["We will update this notice if the website changes, for example if we add a contact form. Last updated: 29 December 2026."] },
    ],
  },
  legal: {
    eyebrow: "Legal notice",
    title: "Information about a product in development.",
    description: "Website terms and medical information notice for HermoHealth.",
    intro: "By using this website you accept that it gives general information only.",
    sections: [
      { kind: "text", title: "No medical advice", body: ["This website does not provide medical advice, diagnosis or treatment. Talk to a qualified healthcare professional about your own health."] },
      { kind: "text", title: "Product status", body: ["HermoHealth is in development. It is not for sale and is not available for clinical use. Features, plans and intended use may change."] },
      { kind: "text", title: "Examples and images", body: ["All records and cases shown are fictional. The scenes on the website are illustrations. Apart from the portraits on the Team page, they do not show real patients, clinics or partners."] },
      { kind: "text", title: "Content and copyright", body: ["The texts, images and brand on this website belong to HermoHealth or are used with permission. Please ask us before you reuse them. The website was made by Ashavid."] },
      { kind: "text", title: "Links", body: ["We link to other websites for more information. We are not responsible for their content."] },
      { kind: "text", title: "Company details", body: ["HermoHealth is being set up as a company in Finland. Registered details will be published here when they are available. You can reach us at admin@hermohealth.com. Last updated: 29 December 2026."] },
    ],
  },
  accessibility: {
    eyebrow: "Accessibility",
    title: "A website that more people can use.",
    description: "Accessibility work and current status of the HermoHealth website.",
    intro: "Our goal is to follow the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.",
    sections: [
      { kind: "text", title: "What we have done", body: ["You can use the website with a keyboard. Text can be enlarged, and the layout adapts to small screens. Animations stop if your device is set to reduce motion. The website has no sound."] },
      { kind: "text", title: "What we have checked", body: ["We run automated accessibility tests on every page in every language. A full audit with people who use assistive technology has not been done yet, so we do not claim full conformance."] },
      { kind: "text", title: "Tell us about a problem", body: ["If something does not work for you, tell us through the contact page. Please say which page it was and what happened."] },
    ],
    cta: { label: "Contact us", href: "/contact" },
  },
};

const en = {
  pages,
  meta: { title: "HermoHealth: clarity in tinnitus care", description: "HermoHealth is developing software that helps hearing-care professionals keep tinnitus assessments, sound plans and follow-up notes together." },
  common: {
    skip: "Skip to content", home: "HermoHealth home", primaryNav: "Primary", mobileNav: "Mobile", openMenu: "Open menu", closeMenu: "Close menu",
    backToTop: "Back to top",
    getInTouch: "Get in touch", requestDemo: "Request a demo", language: "Language",
    platform: "Software for hearing-care professionals, now in development.",
    product: "Product", audiences: "Audiences", company: "Company", information: "Information",
    madeBy: "Website made by", newTab: "opens in a new tab",
    sampleTitle: "Explore a sample record", sampleText: "Switch between visits to see how a clinician could trace a decision back to an earlier conversation. Choose “Show context” to see the reasoning behind each note.",
    notFoundEyebrow: "Page not found", notFoundTitle: "We couldn’t find that page.", notFoundText: "The page may have moved or the address may be incomplete.", goHome: "Go home",
    founders: "Reach the team", foundersText: "You can reach our CEO and our lead researcher directly on LinkedIn.", emailText: "You can also write to us by email.",
  },
  labels: { articles: "Articles", technology: "Technology", "care-program": "Care program", evidence: "Evidence", clinicians: "For clinicians", patients: "For patients", tinnitus: "About tinnitus", about: "About", team: "Team", research: "Research", roadmap: "Roadmap", faq: "FAQ", contact: "Contact", privacy: "Privacy", legal: "Legal notice", accessibility: "Accessibility" },
  team: {
    eyebrow: "Our team", title: "The people behind HermoHealth.", description: "Meet the founders and the senior advisor developing HermoHealth, software for tinnitus care.",
    intro: "Three founders with backgrounds in digital health, medical devices, and mental health and wellbeing, guided by a senior researcher in audiology. Each has worked on this project for more than two years.",
    portrait: "Portrait of", linkedin: "on LinkedIn", cta: "About HermoHealth",
    advisor: {
      label: "Scientific advice",
      role: "Senior Advisor and Lead Researcher",
      bio: [
        "Audiologist with a doctorate, specialised in tinnitus and hearing aids. Guides the research behind HermoHealth.",
        "Has been assistant professor of audiology at Shahid Beheshti University of Medical Sciences in Tehran, and has worked for 14 years with veterans who have hearing loss and tinnitus. First author of a long-term tinnitus study with 974 patients."
      ],
      publications: "Selected publications",
      note: "These publications are independent of HermoHealth and do not evaluate it.",
      more: "Read the full profile"
    },
    people: [
      { role: "Founder and Chief Executive Officer", bio: "Leads HermoHealth. Works in digital health, telemedicine and medical devices." },
      { role: "Co-founder and Chief Marketing Officer", bio: "Leads marketing. Has 3 to 5 years of experience in mental health and wellbeing." },
      { role: "Co-founder and Chief Operating Officer", bio: "Leads operations. Has more than 10 years of experience in digital health, telemedicine and medical devices." },
    ],
  },
  product: {
    label: "The product",
    title: ["Measure the tinnitus.", "Shape the sound."],
    text: "Four connected screens take a clinic from the first hearing test to a sound plan. Each step is designed to build on the one before it.",
    group: "Choose a screen",
    note: "Prototype screens in the HermoHealth design, with sample data.",
    screens: [
      { title: "Hearing test", body: "Read both ears side by side. The audiogram is saved in the patient record.", alt: "Audiogram screen with hearing curves for the right and the left ear" },
      { title: "Sound matching", body: "Rebuild the sound a person hears with 17 bands from 63 Hz to 20 kHz.", alt: "Sound matching screen with a spectrum and a 17-band frequency mixer" },
      { title: "Tinnitus map", body: "Place pitch and intensity on one map, for each ear or for both.", alt: "Tinnitus map with contour rings around a target at 4,100 hertz and 52 percent intensity" },
      { title: "Sound design", body: "Filter a sound around the tinnitus frequency, then compare before and after.", alt: "Sound design screen with a narrow gap cut out of the sound at 4,100 hertz" },
    ],
    edgeTitle: "What sets HermoHealth apart",
    edge: [
      { title: "The plan starts from a measurement", body: "Each sound plan is built to trace back to the tinnitus profile measured for that person." },
      { title: "A clinician has the last word", body: "The software suggests. A hearing-care professional reviews the plan and approves it." },
      { title: "No hearing aid needed", body: "It runs in the browser with headphones and is not tied to any hearing-aid brand." },
      { title: "One record, start to finish", body: "Hearing test, sound match, plan and follow-up are kept in the same patient record instead of in separate tools." },
    ],
    science: ["Co-author of the tinnitus framework behind the platform, published in Scientific Reports in 2024.", "Co-applicant of our international patent application, filed in December 2025, for the method that measures and then adjusts the sound."],
  },
  articles: {
    metaTitle: "Tinnitus articles: causes, sleep, sound and care", title: "Tinnitus, explained in plain words.",
    description: "Twenty short articles about tinnitus and hearing: causes, sleep, hearing tests, therapies, noise and children. Every article lists its sources.",
    intro: "Short answers to common questions about tinnitus and hearing. Every article lists the publications it is based on.",
    home: ["Reading about", "tinnitus."], all: "All articles", shuffle: "Show three others",
    answer: "Short answer", faq: "More questions", sources: "Sources", next: "Read next",
    publisher: "Published by", updated: "Updated", minutes: "min read",
    note: "General information, not medical advice. Talk to a healthcare professional about your own health.",
  },
  home: {
    h1: ["Clarity in", "tinnitus care."],
    lead: "We’re building a workspace where hearing-care professionals can review assessment findings, sound plans and follow-up notes together.",
    explore: "Explore the care program",
    clinicians: { label: "For clinicians", title: "What gets lost between appointments?", text: "Compare the original notes with what came up at follow-up. Select the points you want to carry into the next conversation.", link: "Explore a clinic pilot", alt: "Two people discussing notes at a desk beside a pair of headphones" },
    patients: { label: "For patients", title: ["Before your", "next visit."], more: "More for patients", faq: [
      { title: "Can I use HermoHealth today?", body: "HermoHealth is still in development. This website explains the proposed workspace. It offers no personal assessment, diagnosis or treatment." },
      { title: "Who would review my sound plan?", body: "In the proposed workflow, a qualified hearing-care professional would review the options with you and remain responsible for clinical decisions." },
      { title: "Can I send you my hearing records?", body: "Please keep your records private. Discuss them directly with your healthcare professional. HermoHealth’s contact page is for professional and business inquiries." },
    ] },
    closing: { title: ["Have a question", "worth studying?"], research: "Discuss research" },
  },
  widgets: {
    disclaimer: "Illustrative prototype. Not clinical data.",
    art: { forms: ["Resonance", "Interference", "Phase shift", "Listening"], fig: "Fig.", play: "Play animation", pause: "Pause animation", prev: "Previous artwork", next: "Next artwork" },
    care: { label: "Care program", title: ["It starts with", "listening."], text: "What someone tells a clinician at the first visit can matter months later. Here’s how we propose keeping that conversation going.", alt: "A woman beside a lake", group: "Preview a care stage", preview: "Preview", link: "Explore the care program", steps: [
      { field: "First visit", note: "Two settings came up: work meetings and quiet evenings at home.", title: "Assess and understand", description: "Start with how the person describes their tinnitus. Keep that account alongside the clinician’s findings." },
      { field: "Plan review", note: "The clinician kept work and home separate so each setting could be revisited.", title: "Review and plan", description: "The clinician reviews possible sound plans with the patient and records why they chose a particular approach." },
      { field: "Discussion list", note: "At the next visit, check whether the original work and home routines still apply.", title: "Manage with guidance", description: "Agree on what to discuss next and which decisions need professional review." },
      { field: "Follow-up note", note: "A new shift pattern came up. The previous evening routine is still on file.", title: "Follow up", description: "Return to the previous plan, document changes and decide together what to revisit." },
    ] },
    workspace: { region: "Interactive workspace concept", bar: "Workspace preview", fictional: "Fictional case 01", visit: "Visit", of: "of", choose: "Choose a visit", summary: "Visit summary", nextTalk: "Next discussion", show: "Show context", hide: "Hide context", next: "Next visit", restart: "Restart preview", notes: [
      { name: "First visit", title: "What brought us here?", record: "The conversation focused on listening at work and quiet evenings at home.", next: "Compare the two settings at the plan review.", reason: "The initial discussion raised different questions for work and home. Keep both in view." },
      { name: "Plan review", title: "What did we agree on?", record: "The clinician and the person reviewed sound options for each setting.", next: "Revisit the reasoning behind the choices at follow-up.", reason: "Work and home were discussed separately because the first visit identified two distinct contexts." },
      { name: "Follow-up", title: "What has changed?", record: "The conversation returned to the original plan. A new work schedule came up for discussion.", next: "Review the work setting again with the clinician.", reason: "The earlier discussion assumed a different working day. The original evening notes are still available for comparison." },
    ] },
    desk: { region: "Visit comparison", bar: "Visit comparison", selected: "selected", agenda: "Next visit agenda", legend: "What should we revisit?", first: "First visit", follow: "Follow-up", reset: "Reset", edit: "Edit selection", previewAgenda: "Preview agenda", topics: [
      { name: "Work meetings", before: "Regular daytime meetings", after: "Meetings now span two shifts", prompt: "How does the new shift pattern affect the original work plan?" },
      { name: "Evenings at home", before: "Quiet time after work", after: "Evening routine unchanged", prompt: "Does the earlier evening plan still fit the routine at home?" },
      { name: "Plan rationale", before: "Separate work and home notes", after: "Work context needs review", prompt: "Which reasons for separating work and home still apply?" },
    ] },
    research: { label: "Research questions", region: "Research protocol preview", draft: "Draft study outline", stages: ["Prepare", "Explore", "Review"], back: "Back to artwork", explore: "Explore study outline", group: "Research topic", link: "Review the evidence status", status: "HermoHealth is in development. Product-specific performance, safety and clinical benefit still require evaluation.", topics: [
      { topic: "Repeatability", steps: ["Keep the setting and method consistent across two sessions.", "Pair each observation with its repeat and a reference measurement.", "Examine differences and document possible sources of variation."], question: "Would a second measurement agree with the first?", method: "We want to compare repeated measurements under the same conditions, then check them against an appropriate reference method." },
      { topic: "Usability", steps: ["Give a clinician the fictional case from the workspace preview.", "Ask them to trace the work plan back to the first visit.", "Record which parts of the reasoning were hard to locate."], question: "Can a clinician find the reason behind a plan?", method: "In a proposed usability study, clinicians would use fictional records to reconstruct a decision. We’d look for missing details and places where they lose the thread." },
      { topic: "Clinical value", steps: ["Discuss meaningful outcomes with patients and clinicians.", "Agree on how and when an outcome would be assessed.", "Review the study design and required approvals before any investigation."], question: "Which changes matter to the person receiving care?", method: "We want to work with clinicians and researchers to choose meaningful outcomes and agree on a study design before evaluating clinical benefit." },
    ] },
  },
};
export type Dict = typeof en;
export default en;
