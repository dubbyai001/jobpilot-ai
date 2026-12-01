import {
  ActivityLogEntry,
  ApplicationDraft,
  CandidateProfile,
  TrackedApplication,
  Vacancy,
} from "../types/career";

export const INITIAL_CANDIDATE_PROFILE: CandidateProfile = {
  fullName: "Claire Vance",
  headline: "Senior Product Operations & Delivery Lead",
  location: "London, United Kingdom",
  email: "claire.vance@example.org",
  phone: "+44 20 7946 0821",
  linkedinUrl: "linkedin.com/in/claire-vance-ops",
  summary:
    "Product operations leader with 7 years of experience building release governance, cross-functional planning rituals, and customer feedback loops across B2B SaaS and regulated fintech teams. Focused on translating product strategy into predictable quarterly execution without adding bureaucracy.",
  skills: [
    "Product Operations",
    "Quarterly Roadmapping",
    "Cross-Functional Delivery",
    "Stakeholder Alignment",
    "SQL & Looker Analytics",
    "User Research Synthesis",
    "Release Governance",
    "OKR Frameworks",
    "Process Documentation",
    "Vendor & Tooling Strategy",
  ],
  experience: [
    {
      id: "exp-1",
      roleTitle: "Lead Product Operations Manager",
      company: "Northbridge Ledger Ltd",
      location: "London (Hybrid)",
      startDate: "2023-03",
      endDate: "Present",
      isCurrent: true,
      summary:
        "Partner with VP of Product and 6 engineering squads to standardize quarterly planning, launch readiness, and customer telemetry reviews.",
      highlights: [
        "Redesigned quarterly roadmap intake across 6 product squads, reducing planning cycle time from 4 weeks to 9 business days.",
        "Built a unified release readiness checklist and incident post-mortem cadence adopted by 42 engineers and product managers.",
        "Consolidated customer insight tagging in Looker and Productboard, surfacing top 10 enterprise retention blockers each quarter.",
      ],
    },
    {
      id: "exp-2",
      roleTitle: "Senior Product & Programme Coordinator",
      company: "Alder & Finch Health Systems",
      location: "London (Hybrid)",
      startDate: "2020-06",
      endDate: "2023-02",
      isCurrent: false,
      summary:
        "Managed cross-team delivery dependencies and clinical compliance sign-offs for patient portal releases.",
      highlights: [
        "Coordinated multi-quarter launch of an NHS-integrated appointment scheduling workflow across 3 regional trusts.",
        "Created standardised KPI dashboards tracking onboarding completion rates and support ticket volume post-release.",
        "Facilitated bi-weekly product discovery reviews connecting clinical advisors with UX researchers.",
      ],
    },
    {
      id: "exp-3",
      roleTitle: "Business Operations Analyst",
      company: "Kestrel Commerce Group",
      location: "Manchester, UK",
      startDate: "2018-09",
      endDate: "2020-05",
      isCurrent: false,
      summary:
        "Analysed operational bottlenecks, merchant onboarding metrics, and internal tooling adoption across UK operations.",
      highlights: [
        "Automated weekly merchant activation reporting in SQL, saving operations managers 6 hours per week.",
        "Documented end-to-end onboarding playbooks that shortened merchant verification turnaround by 18%.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "BSc (Hons) Management & Information Systems",
      institution: "University of Manchester",
      yearCompleted: "2018",
      notes: "Upper Second-Class Honours (2:1)",
    },
    {
      id: "edu-2",
      degree: "Reforge Product Strategy & Operations Certificate",
      institution: "Reforge",
      yearCompleted: "2022",
      notes: "Cohort completion certificate",
    },
  ],
  preferences: {
    desiredRoles: [
      "Head of Product Operations",
      "Senior Product Operations Manager",
      "Director of Product Delivery",
    ],
    preferredLocations: ["London", "Remote UK", "Manchester"],
    workArrangements: ["Hybrid", "Remote"],
    employmentTypes: ["Full-time"],
    minimumSalary: "£85,000",
    noticePeriod: "1 month",
  },
};

export const SAMPLE_VACANCIES: Vacancy[] = [
  {
    id: "vac-101",
    title: "Senior Product Operations Manager",
    company: "Meridian Clearing Systems",
    companyIndustry: "Financial Infrastructure",
    location: "London, UK",
    arrangement: "Hybrid",
    employmentType: "Full-time",
    category: "Product & Operations",
    salaryRange: "£90,000 – £105,000",
    postedAgo: "2 days ago",
    overview:
      "Meridian Clearing Systems is seeking an experienced Product Operations Manager to establish clear planning cadences, launch governance, and voice-of-customer reporting across eight B2B payments product teams.",
    responsibilities: [
      "Own the quarterly product planning and OKR alignment cadence across Product, Engineering, and Risk.",
      "Design lightweight launch readiness workflows for regulated payment product releases.",
      "Maintain product health dashboards and partner with Data Analytics on adoption reporting.",
      "Standardise customer feedback synthesis from enterprise account teams into actionable discovery briefs.",
    ],
    requiredQualifications: [
      "5+ years in product operations, programme delivery, or product management within B2B SaaS or fintech.",
      "Demonstrated experience running cross-functional quarterly roadmapping and release governance.",
      "Proficiency with SQL or BI reporting tools (e.g., Looker, Tableau) to monitor product adoption metrics.",
      "Strong written communication and stakeholder facilitation across technical and executive teams.",
    ],
    preferredQualifications: [
      "Experience working in regulated financial services or payments.",
      "Familiarity with Productboard, Jira, and incident retrospective practices.",
    ],
    keySkills: [
      "Product Operations",
      "Quarterly Roadmapping",
      "Release Governance",
      "SQL & Looker Analytics",
      "Stakeholder Alignment",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-102",
    title: "Head of Product Delivery & Operations",
    company: "Harbourline Climate Tech",
    companyIndustry: "Sustainability Software",
    location: "Remote, UK",
    arrangement: "Remote",
    employmentType: "Full-time",
    category: "Product & Operations",
    salaryRange: "£95,000 – £115,000",
    postedAgo: "4 days ago",
    overview:
      "Lead delivery operations for a growing carbon accounting platform serving European manufacturing enterprises. You will report directly to the Chief Product Officer and build operational clarity across 40+ product and engineering staff.",
    responsibilities: [
      "Establish company-wide product delivery rhythms, dependency mapping, and capacity planning.",
      "Coach product managers on discovery documentation, customer beta programmes, and outcome measurement.",
      "Manage the product operations tooling stack and quarterly business review materials for the executive team.",
    ],
    requiredQualifications: [
      "6+ years in product operations, technical programme management, or product leadership.",
      "Proven track record scaling processes in a growth-stage software organisation (50–250 employees).",
      "Fluency in quantitative product analytics and structured user research synthesis.",
    ],
    preferredQualifications: [
      "Experience managing a small operations or programme coordination team.",
      "Exposure to enterprise ESG or supply-chain reporting platforms.",
    ],
    keySkills: [
      "Cross-Functional Delivery",
      "OKR Frameworks",
      "Process Documentation",
      "User Research Synthesis",
      "Vendor & Tooling Strategy",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-103",
    title: "Staff Technical Programme Manager",
    company: "Brampton Cloud Security",
    companyIndustry: "Enterprise Cybersecurity",
    location: "London, UK",
    arrangement: "Hybrid",
    employmentType: "Full-time",
    category: "Software Engineering",
    salaryRange: "£105,000 – £125,000",
    postedAgo: "5 days ago",
    overview:
      "Coordinate multi-quarter platform reliability initiatives and SOC 2 / ISO 27001 engineering milestones across infrastructure and security squads.",
    responsibilities: [
      "Drive cross-squad execution for cloud infrastructure migrations and zero-trust architecture rollouts.",
      "Manage technical risk registers, architecture review boards, and executive status communications.",
      "Partner with Security Compliance to automate evidence collection within CI/CD pipelines.",
    ],
    requiredQualifications: [
      "7+ years leading complex engineering programmes in cloud-native SaaS environments.",
      "Deep understanding of distributed systems, Kubernetes, and AWS/GCP security controls.",
      "Experience coordinating ISO 27001 or SOC 2 Type II technical readiness.",
    ],
    preferredQualifications: [
      "Prior background as a software engineer or infrastructure architect.",
    ],
    keySkills: [
      "Cloud Infrastructure",
      "Technical Programme Management",
      "Security Compliance",
      "Release Governance",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-104",
    title: "Product Insights & Operations Specialist",
    company: "Wellspring Care Partners",
    companyIndustry: "Digital Health",
    location: "Manchester, UK",
    arrangement: "Hybrid",
    employmentType: "Full-time",
    category: "Data & Analytics",
    salaryRange: "£68,000 – £78,000",
    postedAgo: "1 week ago",
    overview:
      "Bridge product analytics and qualitative patient research to help clinical product teams prioritise high-impact improvements.",
    responsibilities: [
      "Build self-serve retention, funnel, and feature adoption dashboards in Looker and SQL.",
      "Maintain the central research repository and run monthly customer insight briefings.",
      "Support product managers with experiment design and post-launch impact evaluations.",
    ],
    requiredQualifications: [
      "3+ years in product operations, product analytics, or business operations.",
      "Strong hands-on SQL querying skills and BI dashboard design experience.",
      "Ability to synthesise qualitative user feedback alongside quantitative metrics.",
    ],
    preferredQualifications: [
      "Experience in UK healthcare or NHS digital service delivery.",
    ],
    keySkills: [
      "SQL & Looker Analytics",
      "User Research Synthesis",
      "Product Operations",
      "Stakeholder Alignment",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-105",
    title: "Principal Service Designer",
    company: "CivicWorks Digital",
    companyIndustry: "Public Sector Consulting",
    location: "Edinburgh, UK",
    arrangement: "Remote",
    employmentType: "Contract",
    category: "Design & Research",
    salaryRange: "£575 – £650 / day",
    postedAgo: "3 days ago",
    overview:
      "6-month contract leading service blueprinting and user-centred design governance for a national citizen licensing modernisation programme.",
    responsibilities: [
      "Lead end-to-end service mapping across online and assisted-digital channels.",
      "Prepare GDS-compliant service assessment artefacts and mentor multidisciplinary designers.",
      "Facilitate alignment workshops with policy leads and engineering architects.",
    ],
    requiredQualifications: [
      "6+ years in service design or senior UX architecture across complex regulated workflows.",
      "Track record passing UK Government Digital Service (GDS) Alpha/Beta assessments.",
      "Strong workshop facilitation and service blueprinting portfolio.",
    ],
    preferredQualifications: [
      "Experience in accessibility auditing (WCAG 2.2 AA).",
    ],
    keySkills: [
      "Service Design",
      "GDS Assessments",
      "Workshop Facilitation",
      "User Research Synthesis",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-106",
    title: "Fractional Product Operations Advisor",
    company: "Linden Grove Ventures",
    companyIndustry: "B2B Software Portfolio",
    location: "Remote, UK",
    arrangement: "Remote",
    employmentType: "Part-time",
    category: "Product & Operations",
    salaryRange: "£48,000 – £56,000 (3 days/wk)",
    postedAgo: "6 days ago",
    overview:
      "Work 3 days per week alongside Series A founders across our portfolio to set up lightweight quarterly roadmapping, customer feedback loops, and launch disciplines.",
    responsibilities: [
      "Conduct 2-week product operating audits for newly funded B2B SaaS companies.",
      "Implement practical OKR tracking, sprint review templates, and customer advisory boards.",
      "Coach first-time Heads of Product on cross-functional delivery communication.",
    ],
    requiredQualifications: [
      "5+ years in product operations or senior product management at B2B software companies.",
      "Ability to tailor lightweight processes to teams of 15–50 people without over-engineering.",
      "Clear executive advisory and documentation skills.",
    ],
    preferredQualifications: [
      "Prior experience consulting or advising multiple product teams simultaneously.",
    ],
    keySkills: [
      "Product Operations",
      "OKR Frameworks",
      "Quarterly Roadmapping",
      "Process Documentation",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-107",
    title: "People Operations & Talent Systems Lead",
    company: "Whitestone Legal Tech",
    companyIndustry: "Legal Software",
    location: "London, UK",
    arrangement: "On-site",
    employmentType: "Full-time",
    category: "People & Talent",
    salaryRange: "£72,000 – £82,000",
    postedAgo: "1 week ago",
    overview:
      "Own our recruitment tooling, hiring manager enablement, and structured onboarding operations as we grow from 140 to 210 team members in London.",
    responsibilities: [
      "Administer ATS workflows, structured interview scorecards, and hiring analytics.",
      "Partner with department heads on headcount forecasting and quarterly workforce planning.",
      "Refine the 90-day employee onboarding journey and internal mobility documentation.",
    ],
    requiredQualifications: [
      "4+ years in people operations, talent operations, or business operations.",
      "Experience managing ATS platforms (Greenhouse or Lever) and HRIS reporting.",
      "Strong analytical precision and stakeholder partnership skills.",
    ],
    preferredQualifications: [
      "CIPD Level 5 or equivalent UK employment law familiarity.",
    ],
    keySkills: [
      "Vendor & Tooling Strategy",
      "Process Documentation",
      "Stakeholder Alignment",
      "People Analytics",
    ],
    isSampleListing: true,
  },
  {
    id: "vac-108",
    title: "Senior Frontend Engineer (Design Systems)",
    company: "Thameside Publishing",
    companyIndustry: "Media & Editorial Tech",
    location: "London, UK",
    arrangement: "Hybrid",
    employmentType: "Full-time",
    category: "Software Engineering",
    salaryRange: "£88,000 – £102,000",
    postedAgo: "4 days ago",
    overview:
      "Build and govern an accessible React and TypeScript component library used across four digital newsroom and subscriber platforms.",
    responsibilities: [
      "Architect accessible, well-tested UI primitives in React, TypeScript, and CSS.",
      "Partner with editorial designers on typography tokens, WCAG AA contrast compliance, and performance budgets.",
      "Maintain Storybook documentation and automated visual regression pipelines.",
    ],
    requiredQualifications: [
      "5+ years building production web applications in React and TypeScript.",
      "Deep expertise in semantic HTML, ARIA patterns, and design token architecture.",
      "Experience mentoring engineers on frontend testing and accessibility.",
    ],
    preferredQualifications: [
      "Experience working in digital publishing or high-traffic editorial platforms.",
    ],
    keySkills: [
      "React & TypeScript",
      "Design Systems",
      "Web Accessibility",
      "Frontend Architecture",
    ],
    isSampleListing: true,
  },
];

export const INITIAL_TRACKED_APPLICATIONS: TrackedApplication[] = [
  {
    id: "app-1",
    vacancyId: "vac-101",
    roleTitle: "Senior Product Operations Manager",
    company: "Meridian Clearing Systems",
    location: "London, UK (Hybrid)",
    status: "Interviewing",
    appliedDate: "2026-11-18",
    nextStep: "Panel discussion with VP Product on 4 Dec",
    notes: "Emphasised Northbridge release readiness cadence and Looker feedback tagging during first screen.",
    savedDraftId: "draft-initial-1",
    updatedAt: "2026-11-28",
  },
  {
    id: "app-2",
    vacancyId: "vac-102",
    roleTitle: "Head of Product Delivery & Operations",
    company: "Harbourline Climate Tech",
    location: "Remote, UK",
    status: "Applied",
    appliedDate: "2026-11-24",
    nextStep: "Awaiting hiring manager review",
    notes: "Submitted tailored cover letter highlighting multi-squad planning reduction from 4 weeks to 9 days.",
    updatedAt: "2026-11-24",
  },
  {
    id: "app-3",
    vacancyId: "vac-106",
    roleTitle: "Fractional Product Operations Advisor",
    company: "Linden Grove Ventures",
    location: "Remote, UK",
    status: "Drafting",
    appliedDate: "2026-11-30",
    nextStep: "Finalise CV summary before submitting",
    notes: "Considering fractional schedule or inquiring about full-time advisory scope.",
    updatedAt: "2026-11-30",
  },
  {
    id: "app-4",
    vacancyId: "vac-104",
    roleTitle: "Product Insights & Operations Specialist",
    company: "Wellspring Care Partners",
    location: "Manchester, UK (Hybrid)",
    status: "Archived",
    appliedDate: "2026-11-04",
    nextStep: "Closed — compensation below target floor",
    notes: "Good role fit given prior Alder & Finch NHS experience, but salary band was below £85k target.",
    updatedAt: "2026-11-14",
  },
];

export const INITIAL_DRAFTS: ApplicationDraft[] = [
  {
    id: "draft-initial-1",
    vacancyId: "vac-101",
    mode: "cover-letter",
    tone: "Measured & Executive",
    draftTitle: "Cover Letter — Meridian Clearing Systems",
    content: `Dear Hiring Team at Meridian Clearing Systems,

I am writing to express my interest in the Senior Product Operations Manager role in London. Over the past seven years in product operations and programme delivery across fintech and regulated health systems, I have focused on giving multi-squad product organisations clear planning rhythms and dependable release governance without introducing unnecessary process overhead.

In my current role as Lead Product Operations Manager at Northbridge Ledger Ltd, I partner with our VP of Product and six engineering squads to run quarterly roadmapping and launch readiness. By redesigning our quarterly intake workflow, I reduced planning cycle time from four weeks to nine business days, while introducing a release readiness and incident post-mortem cadence adopted by 42 engineers and product managers. I also consolidated customer insight tagging across Looker and Productboard so leadership reviews surface verified enterprise retention blockers every quarter.

Previously, as Senior Product & Programme Coordinator at Alder & Finch Health Systems, I managed cross-team dependencies and clinical compliance sign-offs for an NHS-integrated scheduling workflow across three regional trusts. That experience taught me how to balance regulatory rigour with pragmatic delivery timelines—an approach directly relevant to Meridian's B2B payments teams.

I would welcome the opportunity to discuss how my background in roadmapping, release governance, and SQL/Looker product reporting can support Meridian Clearing Systems.

Yours sincerely,
Claire Vance`,
    groundedFactsUsed: [
      "Lead Product Operations Manager at Northbridge Ledger Ltd (6 squads, 4 weeks to 9 business days planning cycle)",
      "Release readiness checklist and post-mortem cadence adopted by 42 engineers and PMs",
      "Customer insight tagging in Looker and Productboard",
      "Senior Product & Programme Coordinator at Alder & Finch Health Systems (NHS-integrated workflow across 3 trusts)",
    ],
    honestyCheckNote:
      "All roles, metrics, and tools cited are directly present in Claire Vance's profile; no unverified payments-specific credentials were added.",
    updatedAt: "2026-11-18",
  },
];

export const INITIAL_ACTIVITY_LOG: ActivityLogEntry[] = [
  {
    id: "act-1",
    action: "Started application draft",
    detail: "Fractional Product Operations Advisor at Linden Grove Ventures",
    timestamp: "Yesterday · 16:40",
    routeTarget: "assistant",
    vacancyId: "vac-106",
  },
  {
    id: "act-2",
    action: "Moved status to Interviewing",
    detail: "Senior Product Operations Manager at Meridian Clearing Systems",
    timestamp: "28 Nov · 11:15",
    routeTarget: "tracker",
    vacancyId: "vac-101",
  },
  {
    id: "act-3",
    action: "Submitted application",
    detail: "Head of Product Delivery & Operations at Harbourline Climate Tech",
    timestamp: "24 Nov · 09:30",
    routeTarget: "tracker",
    vacancyId: "vac-102",
  },
  {
    id: "act-4",
    action: "Saved tailored cover letter",
    detail: "Meridian Clearing Systems (Grounded in 4 verified achievements)",
    timestamp: "18 Nov · 14:20",
    routeTarget: "assistant",
    vacancyId: "vac-101",
  },
];
