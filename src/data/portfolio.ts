import type {
  Certification,
  ContactLink,
  Education,
  Experience,
  Project,
  SkillGroup,
} from '../types/portfolio'

export const profile = {
  name: 'Maryam Ayinla',
  headline: 'Clinical Data Manager | AI Automation Specialist | Prompt Engineer',
  introduction:
    'I combine clinical data management expertise with generative AI and workflow automation to create practical solutions that improve data quality, consistency, and productivity.',
  focus:
    'Focused on clinical data management, AI automation, and responsible digital innovation.',
  biography: [
    'I am Maryam Ayinla, a Clinical Data Manager with growing expertise in generative AI, prompt engineering, and workflow automation. I design practical AI-powered solutions that simplify repetitive tasks, improve productivity, and support better data handling.',
    'My work combines clinical research knowledge with emerging technology. I am particularly interested in applying AI and automation to CRF development, data-quality oversight, reporting, communication, and business-process improvement.',
  ],
  resumePath: '/assets/Maryam_Ayinla_Resume.pdf',
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const strengths = [
  'Clinical data management knowledge',
  'Process-improvement thinking',
  'Prompt and AI-agent design',
  'No-code workflow automation',
  'Quality-focused testing',
  'Clear technical documentation',
]

export const experiences: Experience[] = [
  {
    title: 'Clinical Data Manager',
    organisation: 'Zilla Clinicals',
    period: 'Present',
    location: 'Remote',
    context: 'Promoted from Clinical Data Associate',
    responsibilities: [
      'Review EDC data and CRFs for completeness, consistency, protocol alignment, and timely resolution of discrepancies.',
      'Manage data queries, missing forms, data-cleaning follow-up, coding and reconciliation activities, and database-lock readiness tracking.',
      'Prepare CRF completion guidance, study status reports, data-quality summaries, and clear communications for sites and cross-functional teams.',
      'Collaborate with clinical operations, CRAs, medical and safety colleagues, statisticians, programmers, and study vendors to resolve data issues and maintain inspection-ready documentation.',
      'Identify recurring data-entry risks and improve workflows through quality-control habits, structured guidance, and appropriate AI-assisted process design.',
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Clinical Data Management',
    skills: [
      'CRF design and review',
      'EDC systems',
      'Query management',
      'Data cleaning',
      'Data validation',
      'Data-quality review',
      'Study reporting',
      'Clinical documentation',
      'Quality control',
    ],
  },
  {
    title: 'Generative AI',
    skills: [
      'Prompt engineering',
      'AI-agent design',
      'Structured AI outputs',
      'AI-assisted content generation',
      'Responsible AI use',
      'Human-review workflows',
      'Output validation',
    ],
  },
  {
    title: 'Automation',
    skills: [
      'Make',
      'Tally',
      'Airtable',
      'Workflow triggers',
      'Filters and routers',
      'Conditional logic',
      'Data mapping',
      'Error handling',
      'Process automation',
    ],
  },
  {
    title: 'Product and Technical',
    skills: [
      'Product planning',
      'React',
      'TypeScript',
      'GitHub',
      'Vercel',
      'API integration',
      'Testing and quality assurance',
      'Privacy-aware design',
      'Technical documentation',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'CCG Assist AI — AI-Powered CRF Completion Guideline Generator',
    description:
      'A web application that helps Clinical Data Managers create structured CRF completion guidelines from field metadata.',
    problem:
      'Preparing completion guidelines manually is repetitive and time-consuming, while inconsistent instructions can lead to incomplete data, incorrect entries, and avoidable queries.',
    solution:
      'A privacy-conscious workflow that turns field information, response options, validation rules, and conditional logic into structured, reviewable guidance.',
    role: [
      'Product planning and requirements definition',
      'Prompt engineering and workflow design',
      'Feature evaluation, testing, and quality assurance',
      'Documentation and deployment coordination',
    ],
    tools: ['React', 'TypeScript', 'OpenAI API', 'Vercel', 'GitHub'],
    features: [
      'Support for 11 CRF field types',
      'AI-assisted and deterministic generation',
      'Structured validation and clarification warnings',
      'Editable outputs with Word and print/PDF export',
      'Copy controls, source labels, and safe fallback',
      'Session-only working data and edit-loss protection',
    ],
    outcome:
      'A functional AI-assisted MVP demonstrating how Clinical Data Managers can draft completion instructions more efficiently while maintaining privacy controls and human review.',
    image: '/assets/project-screenshots/ccg-assist-ai.svg',
    imageAlt: 'Illustration of the CCG Assist AI guideline creation and review workflow',
    liveUrl: 'https://myccgai.site',
    repositoryUrl: 'https://github.com/Maryamfola/CCG-Assit-AI',
    featured: true,
  },
  {
    title: 'AI-Powered Lead Classification Workflow',
    description:
      'A no-code workflow that collects client enquiries, applies an approved budget rule, and stores organised records for follow-up.',
    problem:
      'Manually collecting, reviewing, classifying, and entering client enquiries can be repetitive and inconsistent.',
    solution:
      'Tally captures each submission, Make validates and maps it, and Airtable receives a consistent classification: below ₦50,000 is Cold, ₦50,000 or more is Warm, and missing or unclear budgets are Unclassified.',
    tools: ['Tally', 'Make', 'Airtable', 'Generative AI', 'Conditional logic', 'Data mapping'],
    features: [
      'Form-triggered workflow',
      'Budget normalisation',
      'Explicit three-way classification',
      'Structured Airtable records',
    ],
    outcome:
      'The workflow reduces manual lead review, applies consistent classification rules, and creates organised records for faster follow-up.',
    image: '/assets/project-screenshots/lead-classification.svg',
    imageAlt: 'Workflow diagram showing a Tally form flowing through classification rules into Airtable',
  },
  {
    title: 'AI Communication and Content Automation Suite',
    description:
      'A group of AI agents that transform unstructured content into concise, structured, and platform-specific outputs.',
    solution:
      'Purpose-built agents summarise email, document meeting transcripts, produce news briefs, and adapt content for LinkedIn, Facebook, WhatsApp, and email.',
    tools: ['Prompt engineering', 'AI-agent design', 'Information extraction', 'Structured outputs', 'Workflow design'],
    features: [
      'Preserves dates, deadlines, names, figures, and links',
      'Produces structured text, tables, JSON, and HTML',
      'Adapts tone and format to each platform',
      'Uses explicit constraints against unsupported information',
    ],
    outcome:
      'A reusable agent suite for turning raw communication into focused, audience-appropriate outputs with clear information-preservation rules.',
    image: '/assets/project-screenshots/communication-suite.svg',
    imageAlt: 'Illustration of one source message being transformed into several communication formats',
  },
  {
    title: 'Automated Clinical Data Management News Digest',
    description:
      'A workflow that filters clinical data management news and produces a concise, WhatsApp-friendly daily briefing.',
    problem:
      'Reviewing multiple articles takes time and can surface duplicate or lower-priority stories.',
    solution:
      'RSS inputs are collected, duplicates removed, developments ranked, and key facts summarised for automated WhatsApp delivery.',
    tools: ['RSS feeds', 'Make', 'AI summarisation', 'WhatsApp delivery', 'Prompt engineering', 'Content filtering'],
    features: [
      'Duplicate removal',
      'Relevance-based selection',
      'Structured news output',
      'Preservation of key dates, figures, sources, and links',
    ],
    outcome:
      'The workflow reduces the time required to review multiple articles and produces an accessible daily professional briefing.',
    image: '/assets/project-screenshots/news-digest.svg',
    imageAlt: 'Workflow illustration showing news feeds being filtered into a concise mobile digest',
  },
]

export const education: Education[] = [
  {
    qualification: 'M.Sc. Microbiology',
    institution: 'University of Ilorin, Nigeria',
    period: 'In progress, 2026',
    detail:
      'Research focus: soil microorganisms and extracellular antimicrobial peptide production; seminar work on antibiotics and long-term effects on the human microbiome.',
  },
  {
    qualification: 'B.Sc. Microbiology',
    institution: 'Usmanu Danfodiyo University, Sokoto, Nigeria',
    period: '2016',
  },
]

export const certifications: Certification[] = [
  {
    name: 'NexGen PRO Generative AI & AI Automation Program',
    period: 'Graduate, 2026',
    learningAreas: [
      'Generative AI',
      'Prompt engineering',
      'AI-agent development',
      'Make automation',
      'Tally',
      'Airtable',
      'AI-assisted product development',
      'Workflow design',
      'Structured outputs',
    ],
  },
]

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    value: 'folakemaryam7030@gmail.com',
    href: 'mailto:folakemaryam7030@gmail.com',
    kind: 'email',
  },
  {
    label: 'LinkedIn',
    value: 'maryam-ayinla',
    href: 'https://www.linkedin.com/in/maryam-ayinla',
    kind: 'linkedin',
  },
  {
    label: 'GitHub',
    value: 'Maryamfola / CCG Assist AI',
    href: 'https://github.com/Maryamfola/CCG-Assit-AI',
    kind: 'github',
  },
  {
    label: 'Location',
    value: 'Ilorin, Kwara State, Nigeria',
    href: 'https://www.google.com/maps/search/?api=1&query=Ilorin%2C%20Kwara%20State%2C%20Nigeria',
    kind: 'location',
  },
  {
    label: 'Résumé',
    value: 'View or download PDF',
    href: '/assets/Maryam_Ayinla_Resume.pdf',
    kind: 'resume',
  },
]
