export interface AssessmentQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  questions: AssessmentQuestion[];
}

export const assessments: Assessment[] = [
  {
    id: "business-solutions",
    title: "Business Solutions Readiness",
    description:
      "Assess your organization's operational efficiency, process maturity, and business process optimization capabilities.",
    icon: "Building2",
    color: "blue",
    questions: [
      {
        id: 1,
        category: "Process Automation",
        question:
          "What is the current state of process automation in your organization?",
        options: [
          "Fully automated end-to-end workflows with AI/ML integration",
          "Partially automated with some manual interventions",
          "Basic automation for repetitive tasks only",
          "Primarily manual processes with minimal automation",
        ],
      },
      {
        id: 2,
        category: "Process Documentation",
        question: "How well-documented are your business processes?",
        options: [
          "Comprehensive documentation with regular updates and version control",
          "Documented but not regularly updated",
          "Basic documentation for critical processes only",
          "Limited or no process documentation",
        ],
      },
      {
        id: 3,
        category: "Performance Metrics",
        question:
          "How does your organization track and measure process performance?",
        options: [
          "Real-time dashboards with KPIs and automated alerts",
          "Regular reporting with defined metrics",
          "Periodic manual reviews",
          "No systematic performance tracking",
        ],
      },
      {
        id: 4,
        category: "Process Improvement",
        question: "What is your approach to continuous process improvement?",
        options: [
          "Structured methodology (Six Sigma, Lean) with dedicated team",
          "Regular improvement initiatives with cross-functional teams",
          "Ad-hoc improvements based on issues",
          "No formal improvement process",
        ],
      },
      {
        id: 5,
        category: "Technology Integration",
        question: "How well are your business systems integrated?",
        options: [
          "Fully integrated with real-time data synchronization",
          "Integrated with some manual data transfers",
          "Siloed systems with limited integration",
          "Disconnected systems requiring manual coordination",
        ],
      },
    ],
  },
  {
    id: "compliance-kyc-aml",
    title: "Compliance & KYC/AML Readiness",
    description:
      "Evaluate your KYC/AML infrastructure, compliance automation level, and regulatory risk management capabilities.",
    icon: "Shield",
    color: "purple",
    questions: [
      {
        id: 1,
        category: "KYC Solutions",
        question:
          "How does your organization currently handle customer onboarding and KYC verification?",
        options: [
          "Fully automated AI-powered system with real-time verification",
          "Semi-automated with manual review steps",
          "Primarily manual process with basic digital tools",
          "Completely manual paper-based process",
        ],
      },
      {
        id: 2,
        category: "KYC Solutions",
        question:
          "Does your organization have a perpetual KYC (pKYC) system to continuously monitor customer risk profiles?",
        options: [
          "Yes, with automated real-time monitoring and alerts",
          "Yes, but requires manual periodic reviews",
          "No, we conduct periodic reviews only",
          "No ongoing monitoring in place",
        ],
      },
      {
        id: 3,
        category: "AML Compliance",
        question:
          "How does your organization screen customers against AML watchlists and sanctions lists?",
        options: [
          "Automated screening against global databases with real-time updates",
          "Periodic manual checks using third-party databases",
          "Basic screening during onboarding only",
          "No systematic screening process",
        ],
      },
      {
        id: 4,
        category: "AML Compliance",
        question:
          "What is your organization's approach to Enhanced Due Diligence (EDD) for high-risk customers?",
        options: [
          "AI-enabled risk scoring with automated EDD workflows",
          "Manual EDD process with documented procedures",
          "Basic additional checks for flagged customers",
          "No formal EDD process",
        ],
      },
      {
        id: 5,
        category: "KYC Solutions",
        question:
          "How does your organization manage and document Ultimate Beneficial Ownership (UBO) information?",
        options: [
          "Centralized digital system with automated verification and updates",
          "Digital records with manual verification process",
          "Spreadsheet-based tracking",
          "Paper-based or no systematic tracking",
        ],
      },
    ],
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation Readiness",
    description:
      "Measure your digital maturity, technology adoption, customer experience capabilities, and innovation readiness.",
    icon: "Zap",
    color: "green",
    questions: [
      {
        id: 1,
        category: "Digital Strategy",
        question:
          "How would you describe your organization's digital strategy and roadmap?",
        options: [
          "Comprehensive digital strategy with clear roadmap and executive sponsorship",
          "Basic digital initiatives but no integrated strategy",
          "Exploring digital opportunities without formal plan",
          "No digital strategy in place",
        ],
      },
      {
        id: 2,
        category: "Customer Experience",
        question:
          "What is your organization's approach to customer digital experience?",
        options: [
          "Omnichannel experience with personalized journeys and AI-driven engagement",
          "Multi-channel presence with basic digital touchpoints",
          "Limited digital channels, primarily traditional interactions",
          "Minimal digital customer interaction",
        ],
      },
      {
        id: 3,
        category: "Data & Analytics",
        question:
          "How does your organization leverage data and analytics for decision-making?",
        options: [
          "Advanced analytics with AI/ML, real-time insights, and predictive capabilities",
          "Basic reporting and dashboards for key metrics",
          "Manual data analysis with limited insights",
          "Minimal data-driven decision making",
        ],
      },
      {
        id: 4,
        category: "Technology Infrastructure",
        question: "How would you describe your technology infrastructure?",
        options: [
          "Cloud-native with microservices and API-first architecture",
          "Hybrid cloud with some legacy systems",
          "On-premise with limited cloud adoption",
          "Legacy systems with minimal modernization",
        ],
      },
      {
        id: 5,
        category: "Innovation Culture",
        question:
          "How does your organization approach innovation and experimentation?",
        options: [
          "Dedicated innovation team with structured experimentation process",
          "Encouraged but not systematically supported",
          "Limited to specific projects or departments",
          "Not a priority or focus area",
        ],
      },
      {
        id: 6,
        category: "Digital Skills",
        question: "What is the digital skill level of your workforce?",
        options: [
          "Advanced digital skills with ongoing training programs",
          "Moderate skills with some training initiatives",
          "Basic digital literacy with limited training",
          "Significant skills gap with no training program",
        ],
      },
      {
        id: 7,
        category: "Agile Practices",
        question:
          "How does your organization approach project delivery and development?",
        options: [
          "Fully agile with DevOps and continuous delivery",
          "Agile for some projects, traditional for others",
          "Traditional waterfall methodology",
          "No structured methodology",
        ],
      },
      {
        id: 8,
        category: "Cybersecurity",
        question:
          "How mature is your cybersecurity and data protection framework?",
        options: [
          "Advanced security with zero-trust architecture and continuous monitoring",
          "Standard security measures with regular audits",
          "Basic security controls with periodic reviews",
          "Minimal security measures in place",
        ],
      },
    ],
  },
];
