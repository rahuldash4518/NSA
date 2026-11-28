/**
 * Centralized, editable content repository for NSA.
 * All marketing copy, capability definitions, contact placeholders, and legal drafts
 * live here so content updates and future CMS/API integrations remain straightforward.
 */

export interface CapabilityItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  iconName: 'eye' | 'shieldCheck' | 'sliders' | 'clipboardCheck' | 'brainCircuit' | 'fileBarChart';
  accentColor: string;
  previewSummary: string;
  highlights: string[];
  mockMetrics: { label: string; value: string; status: 'info' | 'warning' | 'ok' }[];
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  bullets: string[];
  stageTag: string;
  architectureNote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactChannelPlaceholder {
  id: string;
  label: string;
  description: string;
  placeholderValue: string;
}

export const SITE_META = {
  brandName: 'NSA',
  tagline: 'Intelligent Network Security & Compliance Auditing',
  stageNotice: 'Product Under Active Development — Prototype Stage',
  copyright: '© 2026 NSA. All Rights Reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Services', path: '/services' },
  { label: 'Support', path: '/support' },
] as const;

export const HOME_CONTENT = {
  seo: {
    title: 'NSA | Intelligent Network Security & Compliance Auditing',
    description:
      'Discover NSA, an emerging cybersecurity technology company developing intelligent multi-vendor network security auditing and compliance assessment solutions.',
  },
  hero: {
    badge: 'Development Initiative · Multi-Vendor Security Intelligence',
    headline: 'Intelligent Security. Complete Network Visibility.',
    supportingDescription:
      'Transforming network security auditing through intelligent automation, multi-vendor visibility and advanced compliance analysis.',
    additionalDescription:
      'NSA is developing a centralized security intelligence platform designed to help organizations assess network configurations, identify potential security weaknesses and simplify compliance management.',
    primaryCta: 'Explore Our Platform',
    secondaryCta: 'Request a Demo',
  },
  introduction: {
    eyebrow: 'The Challenge & Our Approach',
    heading: 'Rethinking the Way Organizations Manage Network Security.',
    paragraphs: [
      'Modern enterprise networks are increasingly complex, distributed and difficult to manage. Maintaining visibility across multiple network environments while identifying configuration weaknesses and meeting security requirements can become a challenging task.',
      'NSA aims to simplify this process through centralized network security visibility, automated configuration assessment and intelligent security insights.',
    ],
  },
  capabilities: {
    eyebrow: 'Platform Capabilities',
    heading: 'One Platform. Multiple Security Capabilities.',
    subheading:
      'Bringing network security auditing, configuration analysis and compliance visibility into a unified platform.',
    items: [
      {
        id: 'multi-vendor-visibility',
        title: 'Multi-Vendor Network Visibility',
        shortLabel: 'Visibility Mesh',
        description:
          'Designed to provide centralized visibility across supported network environments, helping organizations understand their security infrastructure from one place.',
        iconName: 'eye',
        accentColor: '#37C5E8',
        previewSummary:
          'Unified topology & policy inventory view spanning heterogeneous firewall and routing environments.',
        highlights: [
          'Centralized read-only device & policy inventory view',
          'Initial development targets: Cisco & Fortinet environments',
          'Cross-environment visibility without manual CLI hopping',
        ],
        mockMetrics: [
          { label: 'Target Vendors', value: 'Cisco · Fortinet', status: 'info' },
          { label: 'Inspection Mode', value: 'Read-Only', status: 'ok' },
          { label: 'Topology State', value: 'Prototype Model', status: 'info' },
        ],
      },
      {
        id: 'automated-security-auditing',
        title: 'Automated Security Auditing',
        shortLabel: 'Audit Engine',
        description:
          'Evaluate network configurations through structured security checks to identify potential weaknesses, insecure settings and configuration inconsistencies.',
        iconName: 'shieldCheck',
        accentColor: '#168BFF',
        previewSummary:
          'Structured, repeatable rule-set evaluations engineered to reduce manual configuration audit cycles.',
        highlights: [
          'Deterministic rule-engine checks on collected configs',
          'Detection of permissive rules & insecure services',
          'Consistent evaluation baseline across environments',
        ],
        mockMetrics: [
          { label: 'Audit Mode', value: 'Structured Checks', status: 'info' },
          { label: 'Rule Evaluation', value: 'Non-Intrusive', status: 'ok' },
          { label: 'Scope', value: 'Config Baseline', status: 'info' },
        ],
      },
      {
        id: 'configuration-analysis',
        title: 'Configuration Analysis',
        shortLabel: 'Config Analyzer',
        description:
          'Analyze network device configurations to highlight potentially risky settings and security misconfigurations.',
        iconName: 'sliders',
        accentColor: '#37C5E8',
        previewSummary:
          'Deep inspection of ACLs, interface hardening, administrative access controls, and policy structure.',
        highlights: [
          'Shadowed, overly broad, or inconsistent rule detection',
          'Device hardening & management plane review',
          'Clear configuration context for engineering review',
        ],
        mockMetrics: [
          { label: 'Analysis Focus', value: 'ACLs & Hardening', status: 'info' },
          { label: 'Risk Flagging', value: 'Misconfig Review', status: 'warning' },
          { label: 'Data Source', value: 'Authorized Snapshot', status: 'ok' },
        ],
      },
      {
        id: 'compliance-assessment',
        title: 'Compliance Assessment',
        shortLabel: 'Compliance Matrix',
        description:
          'Support security compliance evaluations through configurable checks and structured reporting against selected security requirements.',
        iconName: 'clipboardCheck',
        accentColor: '#168BFF',
        previewSummary:
          'Map configuration posture against configurable organizational baselines and security frameworks.',
        highlights: [
          'Configurable check profiles aligned to security policies',
          'Clear pass, review, and attention status grouping',
          'Audit-ready documentation structure under development',
        ],
        mockMetrics: [
          { label: 'Check Profiles', value: 'Configurable', status: 'info' },
          { label: 'Output Format', value: 'Structured Matrix', status: 'ok' },
          { label: 'Stage', value: 'Prototype Design', status: 'info' },
        ],
      },
      {
        id: 'intelligent-risk-insights',
        title: 'Intelligent Risk Insights',
        shortLabel: 'NSA Intelligence',
        description:
          'Present security findings in an understandable format, helping technical teams interpret potential risks and prioritize their attention.',
        iconName: 'brainCircuit',
        accentColor: '#37C5E8',
        previewSummary:
          'Planned AI-assisted layer translating raw configuration findings into prioritized, human-readable guidance.',
        highlights: [
          'Contextual explanations for technical & security teams',
          'Severity-based prioritization of audit observations',
          'Actionable remediation guidance without guesswork',
        ],
        mockMetrics: [
          { label: 'Intelligence Layer', value: 'AI-Assisted (Planned)', status: 'info' },
          { label: 'Prioritization', value: 'Severity Tiers', status: 'warning' },
          { label: 'Clarity', value: 'Plain Context', status: 'ok' },
        ],
      },
      {
        id: 'security-reporting',
        title: 'Security Reporting',
        shortLabel: 'Report Studio',
        description:
          'Organize audit observations, security findings and recommendations into structured reports that support better security decision-making.',
        iconName: 'fileBarChart',
        accentColor: '#168BFF',
        previewSummary:
          'Executive summaries and detailed engineering findings consolidated for governance and operations.',
        highlights: [
          'Structured observation & recommendation summaries',
          'Historical assessment tracking roadmap',
          'Shareable outputs for IT and security stakeholders',
        ],
        mockMetrics: [
          { label: 'Report Views', value: 'Summary & Detail', status: 'info' },
          { label: 'Audience', value: 'IT & Leadership', status: 'ok' },
          { label: 'Tracking', value: 'Historical Roadmap', status: 'info' },
        ],
      },
    ] as CapabilityItem[],
  },
  howItWorks: {
    eyebrow: 'Platform Architecture Flow',
    heading: 'From Network Connection to Actionable Security Insights.',
    description:
      'NSA is being designed around a streamlined auditing workflow that aims to make network security assessment more organized and efficient.',
    steps: [
      {
        stepNumber: 'STEP 01',
        title: 'CONNECT',
        description:
          'Establish a secure connection with supported network environments through the proposed customer-side connector.',
        detail: 'Outbound-initiated, read-only architecture engineered for enterprise boundary control.',
      },
      {
        stepNumber: 'STEP 02',
        title: 'COLLECT',
        description:
          'Retrieve authorized network configuration information required for security assessment.',
        detail: 'Captures targeted device configuration snapshots without altering live traffic paths.',
      },
      {
        stepNumber: 'STEP 03',
        title: 'ANALYZE',
        description:
          'Evaluate collected configurations through security checks and compliance assessment logic.',
        detail: 'Applies deterministic auditing rules alongside planned AI-assisted interpretation.',
      },
      {
        stepNumber: 'STEP 04',
        title: 'REPORT',
        description:
          'Present findings, potential risks and recommendations through a centralized reporting interface.',
        detail: 'Organizes observations by severity and context for rapid engineering review.',
      },
    ] as WorkflowStep[],
  },
  ecosystem: {
    eyebrow: 'Technology Ecosystem',
    heading: 'Built with Multi-Vendor Network Environments in Mind.',
    description:
      "Enterprise network infrastructure often involves different networking technologies. NSA's development roadmap begins with a focus on Cisco and Fortinet environments, with the broader objective of expanding multi-vendor compatibility.",
    targets: [
      {
        name: 'Cisco',
        badge: 'Initial Development Target',
        focusArea: 'Enterprise Routing, Switching & Firewall Configurations',
        summary:
          'Targeted support for evaluating Cisco IOS / ASA / Firepower configuration structures through read-only assessment workflows.',
        note: 'In active prototype development — not a completed integration or official partnership.',
      },
      {
        name: 'Fortinet',
        badge: 'Initial Development Target',
        focusArea: 'Next-Generation Firewall & Security Policy Auditing',
        summary:
          'Targeted support for inspecting FortiGate security policies, administrative hardening, and configuration consistency.',
        note: 'In active prototype development — not a completed integration or official partnership.',
      },
    ],
    footnote: 'Additional technology integrations may be introduced as the platform evolves.',
  },
  whyNsa: {
    eyebrow: 'Value Proposition',
    heading: 'A Smarter Approach to Network Security Auditing.',
    benefits: [
      {
        title: 'Centralized Visibility',
        description: 'Bring network security assessment information into a unified environment.',
      },
      {
        title: 'Reduced Manual Effort',
        description: 'Help simplify repetitive security auditing and configuration review activities.',
      },
      {
        title: 'Actionable Findings',
        description:
          'Make complex security observations easier to understand through structured findings and recommendations.',
      },
      {
        title: 'Scalable Architecture',
        description:
          'Build toward a flexible platform designed to support expanding network environments and future technology integrations.',
      },
    ],
  },
  futureVision: {
    eyebrow: 'Long-Term Direction',
    heading: 'Building the Future of Intelligent Network Security.',
    description:
      "NSA's vision extends beyond traditional configuration auditing. We aim to develop an intelligent security ecosystem that helps organizations move toward more proactive, efficient and informed network security management.",
    disclaimer:
      'Capabilities depicted below represent NSA’s architectural direction and ongoing research roadmap rather than currently deployed commercial features.',
  },
  finalCta: {
    heading: "Let's Build a More Secure Network Environment.",
    description: 'Explore the possibilities of intelligent network security auditing with NSA.',
    primaryCta: 'Contact Our Team',
    secondaryCta: 'Request a Demo',
  },
};

export const ABOUT_CONTENT = {
  seo: {
    title: 'About Us | NSA Cybersecurity Technology',
    description:
      'Learn about NSA, our mission to simplify network security auditing, our architectural principles, and our current prototype development journey.',
  },
  hero: {
    eyebrow: 'About NSA',
    heading: 'Engineering a Smarter Approach to Cybersecurity.',
    description:
      'At NSA, we are focused on developing intelligent technology that simplifies network security auditing, configuration assessment and compliance management.',
  },
  whoWeAre: {
    heading: 'About NSA',
    paragraphs: [
      'NSA is an emerging cybersecurity technology initiative focused on developing an AI-driven, multi-vendor network security compliance auditing platform.',
      'Our objective is to address the challenges organizations face when managing complex network environments, reviewing security configurations and maintaining visibility across their infrastructure.',
      'Through automation, intelligent analysis and centralized reporting, we aim to make network security assessment more accessible, organized and efficient.',
    ],
  },
  mission: {
    heading: 'Our Mission',
    content:
      'To simplify network security auditing through intelligent automation, meaningful security insights and accessible technology.',
  },
  vision: {
    heading: 'Our Vision',
    content:
      'To build an intelligent and scalable cybersecurity platform that empowers organizations with better network visibility, stronger security awareness and simplified compliance management.',
  },
  values: {
    heading: 'Our Core Values',
    items: [
      {
        title: 'Security First',
        description:
          'Designing every workflow with non-intrusive, read-only boundaries and strict respect for enterprise infrastructure integrity.',
      },
      {
        title: 'Continuous Innovation',
        description:
          'Advancing configuration analysis and intelligent auditing methods to keep pace with evolving network architectures.',
      },
      {
        title: 'Transparency',
        description:
          'Communicating clearly about what our platform currently supports, how checks operate, and where our roadmap is headed.',
      },
      {
        title: 'Intelligent Automation',
        description:
          'Removing repetitive manual inspection overhead while keeping security teams firmly in control of decisions.',
      },
      {
        title: 'Scalable Technology',
        description:
          'Engineering modular abstractions that grow naturally from initial vendor targets toward broad enterprise ecosystems.',
      },
    ],
  },
  technologyApproach: {
    eyebrow: 'Engineering Principles',
    heading: 'Designed for Modern Network Environments.',
    principles: [
      {
        title: 'Multi-vendor architecture',
        detail:
          'Normalized configuration parsing designed to accommodate diverse networking vendors under one assessment model.',
      },
      {
        title: 'Cloud-based platform approach',
        detail:
          'Centralized intelligence and reporting interface designed for accessible, modern enterprise operations.',
      },
      {
        title: 'Customer-side connector architecture',
        detail:
          'Proposed lightweight connector positioned within the customer network boundary to retrieve authorized configuration data securely.',
      },
      {
        title: 'Read-only auditing as the initial development focus',
        detail:
          'Non-disruptive configuration evaluation ensuring assessment activities do not alter live production network state.',
      },
      {
        title: 'Automated configuration analysis',
        detail:
          'Structured security rules applied systematically to highlight risky settings and policy inconsistencies.',
      },
      {
        title: 'Structured security reporting',
        detail:
          'Clear categorization of audit findings, severity levels, and recommended remediation steps.',
      },
      {
        title: 'Future-ready integration architecture',
        detail:
          'Extensible service boundaries built so additional vendors, compliance profiles, and enterprise workflows can be added cleanly.',
      },
    ],
  },
  developmentJourney: {
    eyebrow: 'Current Development Stage',
    heading: 'Developing the Next Generation of Network Security Auditing.',
    content:
      'NSA is currently in its development and prototype stage. Our focus is on building the foundational architecture, developing core auditing capabilities and evaluating the requirements of modern enterprise network environments.',
    note: 'The stages below outline NSA’s development lifecycle rather than claims of completed commercial milestones.',
    stages: [
      {
        stage: 'Stage 01',
        title: 'Concept and Research',
        status: 'Foundational Focus',
        description:
          'Studying enterprise auditing bottlenecks, multi-vendor policy complexity, and compliance reporting needs.',
      },
      {
        stage: 'Stage 02',
        title: 'Architecture and Planning',
        status: 'Foundational Focus',
        description:
          'Designing the customer-side connector model, normalized configuration schema, and read-only auditing pipeline.',
      },
      {
        stage: 'Stage 03',
        title: 'Prototype Development',
        status: 'Current Active Phase',
        description:
          'Building core configuration assessment logic, initial Cisco & Fortinet target parsers, and reporting workflows.',
      },
      {
        stage: 'Stage 04',
        title: 'Platform Expansion',
        status: 'Planned Direction',
        description:
          'Expanding multi-vendor coverage, AI-assisted contextual insights, and enterprise evaluation capabilities.',
      },
    ],
  },
};

export const SERVICES_CONTENT = {
  seo: {
    title: 'Our Services | NSA Network Security Assessment',
    description:
      'Explore the network security auditing, configuration assessment, compliance analysis, and AI-assisted security insight capabilities NSA is developing.',
  },
  hero: {
    eyebrow: 'Intended Capabilities & Services',
    heading: 'Comprehensive Network Security Assessment.',
    description:
      'Explore the security capabilities NSA is working toward, designed to help organizations improve network visibility, identify configuration weaknesses and simplify compliance assessment.',
    notice:
      'Important Notice: The capabilities presented below describe NSA’s intended product and service roadmap currently in prototype development, not commercially available offerings.',
  },
  services: [
    {
      number: 'SERVICE 01',
      id: 'network-security-auditing',
      title: 'Network Security Auditing',
      description:
        'Network security auditing focuses on evaluating device configurations and identifying potential security weaknesses across network infrastructure.',
      bullets: [
        'Security configuration reviews.',
        'Identification of insecure settings.',
        'Security policy observations.',
        'Structured audit findings.',
      ],
      stageTag: 'Core Prototype Focus',
      architectureNote: 'Read-only evaluation pipeline for supported firewall & network devices.',
    },
    {
      number: 'SERVICE 02',
      id: 'configuration-assessment',
      title: 'Network Configuration Assessment',
      description:
        'Configuration assessment aims to identify potentially risky configurations, inconsistencies and settings that may weaken network security.',
      bullets: [
        'Configuration analysis.',
        'Security rule assessment.',
        'Configuration consistency checks.',
        'Risk identification.',
      ],
      stageTag: 'Core Prototype Focus',
      architectureNote: 'Deep rule-set and device hardening inspection across initial target vendors.',
    },
    {
      number: 'SERVICE 03',
      id: 'compliance-assessment',
      title: 'Compliance Assessment',
      description:
        'Compliance assessment aims to help organizations evaluate network configurations against selected security requirements and best practices.',
      bullets: [
        'Configurable security checks.',
        'Compliance observations.',
        'Assessment summaries.',
        'Compliance reporting.',
      ],
      stageTag: 'In Development',
      architectureNote: 'Customizable rule mappings aligned to internal policies and control sets.',
    },
    {
      number: 'SERVICE 04',
      id: 'vulnerability-risk-analysis',
      title: 'Vulnerability and Risk Analysis',
      description:
        'Risk analysis aims to help technical teams understand potential security weaknesses and prioritize findings according to their importance.',
      bullets: [
        'Risk identification.',
        'Severity-based categorization.',
        'Potential exposure analysis.',
        'Recommended corrective actions.',
      ],
      stageTag: 'In Development',
      architectureNote: 'Structured risk scoring model prioritizing impactful misconfigurations.',
    },
    {
      number: 'SERVICE 05',
      id: 'security-reporting-analytics',
      title: 'Security Reporting and Analytics',
      description:
        'Structured security reporting helps organizations understand audit outcomes and communicate findings more effectively.',
      bullets: [
        'Audit summaries.',
        'Security findings.',
        'Historical assessment views.',
        'Recommendation reports.',
      ],
      stageTag: 'In Development',
      architectureNote: 'Unified executive and technical reporting templates.',
    },
    {
      number: 'SERVICE 06',
      id: 'ai-assisted-insights',
      title: 'AI-Assisted Security Insights',
      description:
        "NSA's planned AI-assisted intelligence layer aims to make security findings easier to understand by providing contextual explanations and recommendations.",
      bullets: [
        'Finding explanations.',
        'Contextual security insights.',
        'Recommended actions.',
        'Simplified technical interpretation.',
      ],
      stageTag: 'Planned Intelligence Layer',
      architectureNote: 'Contextual explanation layer augmenting deterministic security checks.',
    },
  ] as ServiceItem[],
  comparison: {
    eyebrow: 'Methodology Comparison',
    heading: 'Moving Beyond Fragmented Manual Auditing.',
    traditional: {
      title: 'Traditional Approach',
      items: [
        'Repetitive manual configuration reviews.',
        'Fragmented security information.',
        'Time-consuming report preparation.',
        'Difficulties understanding complex findings.',
      ],
    },
    nsa: {
      title: "NSA's Proposed Approach",
      items: [
        'Structured security assessment.',
        'Centralized visibility.',
        'Organized reporting.',
        'Intelligent security insights.',
      ],
    },
  },
  cta: {
    heading: 'Interested in Exploring NSA?',
    description:
      'Connect with our team to discuss network security auditing, compliance assessment and potential collaboration.',
    buttonLabel: 'Contact Us',
  },
};

export const SUPPORT_CONTENT = {
  seo: {
    title: 'Support & Contact | NSA Cybersecurity Technology',
    description:
      'Get in touch with NSA regarding our network security compliance auditing platform, technical enquiries, partnerships, or frequently asked questions.',
  },
  hero: {
    eyebrow: 'Support & Enquiries',
    heading: 'How Can We Help You?',
    description:
      'Whether you have questions about our technology, business opportunities or potential collaborations, our team would be glad to hear from you.',
  },
  contact: {
    heading: 'Get in Touch',
    description:
      'Have a question or want to learn more about NSA? Send us a message and we will get back to you.',
    // Editable contact placeholders — configure real details when ready for deployment
    channels: [
      {
        id: 'general',
        label: 'General Enquiries',
        description: 'Questions about NSA, our platform roadmap, and general information.',
        placeholderValue: '[Editable Placeholder: General Enquiries Contact]',
      },
      {
        id: 'business',
        label: 'Business Enquiries',
        description: 'Discussions around enterprise needs, evaluation, and commercial interest.',
        placeholderValue: '[Editable Placeholder: Business Enquiries Contact]',
      },
      {
        id: 'technical',
        label: 'Technical Enquiries',
        description: 'Architecture questions, connector design, and supported target environments.',
        placeholderValue: '[Editable Placeholder: Technical Enquiries Contact]',
      },
      {
        id: 'partnerships',
        label: 'Partnerships',
        description: 'Technology collaboration, pilot discussions, and investor introductions.',
        placeholderValue: '[Editable Placeholder: Partnerships Contact]',
      },
    ] as ContactChannelPlaceholder[],
  },
  faqs: [
    {
      question: 'What is NSA?',
      answer:
        'NSA is an emerging cybersecurity technology initiative focused on developing an AI-driven network security compliance auditing platform.',
    },
    {
      question: 'What does the NSA platform aim to do?',
      answer:
        'The platform aims to simplify network security auditing, configuration analysis, compliance assessment and security reporting.',
    },
    {
      question: 'Which network technologies are initially being targeted?',
      answer: 'The initial development focus is on Cisco and Fortinet network environments.',
    },
    {
      question: 'Does NSA support automated network changes?',
      answer:
        'The initial development focus is read-only security auditing. Future capabilities may explore controlled security remediation and automation.',
    },
    {
      question: 'Is the NSA platform commercially available?',
      answer:
        'NSA is currently in its development and prototype stage. Product capabilities and availability will be communicated as development progresses.',
    },
    {
      question: 'How can businesses collaborate with NSA?',
      answer:
        'Businesses interested in discussing potential collaboration, technology evaluation or controlled pilot opportunities can contact our team through the enquiry form.',
    },
  ] as FAQItem[],
};

export const FOOTER_CONTENT = {
  description:
    'Developing intelligent technology for modern network security auditing, compliance assessment and security visibility.',
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Our Services', path: '/services' },
    { label: 'Support', path: '/support' },
  ],
  solutions: [
    { label: 'Network Security Auditing', path: '/services#network-security-auditing' },
    { label: 'Configuration Assessment', path: '/services#configuration-assessment' },
    { label: 'Compliance Assessment', path: '/services#compliance-assessment' },
    { label: 'Security Analytics', path: '/services#security-reporting-analytics' },
  ],
  contactLinks: [
    { label: 'General Enquiries', path: '/support#contact', placeholder: '[Editable Placeholder]' },
    { label: 'Business Enquiries', path: '/support#contact', placeholder: '[Editable Placeholder]' },
    { label: 'Request a Demo', path: '#demo', placeholder: 'Interactive Demo Form' },
  ],
};
