export const links = {
  linkedin: "https://www.linkedin.com/company/ace-the-academia/?viewAsMember=true",
  whatsapp: "https://wa.me/27739298456",
  whatsappNumber: "27739298456",
  email: "aceacademia2022@gmail.com",
  phone: "073 929 8456",
};

export const bootcampOrganizerApi = {
  baseUrl: process.env.REACT_APP_BOOTCAMP_API_URL || "http://localhost:4010",
  discoverEndpoint: "/api/v1/discover",
  registerEndpoint: "/api/v1/discover/:slug/register",
  healthEndpoint: "/health",
};

export const company = {
  name: "Ace the Academia",
  legalName: "Ace the Academia",
  academy: "Ace the Academia",
  location: "South Africa",
  established: "2024",
  tagline: "Advancing education with Artificial Intelligence and Technology.",
};

// Services array kept for backwards compatibility with routing
export const services = [
  {
    slug: "education",
    number: "01",
    shortCode: "ED",
    name: "Academy",
    summary: "Transformative learning programmes powered by AI and Technology.",
    tagline: ["Transforming", "Learning", "Across Africa"],
    intro: "We partner with learners, schools, universities and organisations to make high-quality education more accessible, practical and measurable through Artificial Intelligence and Technology.",
    overview: [
      "Ace the Academia is built on the belief that access to quality learning should be practical, contextual and empowering.",
      "We harness Artificial Intelligence and Technology to support every stage of the learning journey, from foundational academic support to professional certification and corporate training.",
      "Our work combines curriculum design, AI-powered facilitation and learner support so programmes are not only well presented, but useful in real life."
    ],
    pillars: [
      { title: "AI-Enhanced Learning", text: "Intelligent systems that adapt to learner needs and pace." },
      { title: "Technology Integration", text: "Digital tools that make education accessible, engaging and measurable." },
      { title: "Community Impact", text: "Education work designed to uplift learners and the communities around them." }
    ],
    offerings: [
      "K-12 academic support",
      "Professional certification",
      "AI-powered training programmes",
      "Curriculum consulting",
      "Tech-enabled learning",
      "Assessment solutions"
    ],
    stats: ["5+ programme types", "South African reach", "AI-powered"],
    quote: "Education is the infrastructure behind every future we want to build."
  }
];

export const bootcamp = {
  title: "AI n8n Automation Bootcamp",
  host: "Ace the Academia",
  price: "R720",
  dateRange: "Starts 29 August 2026",
  duration: "6 weeks",
  delivery: "Live online via Zoom",
  paymentLink: links.payment,
  summary: "A practical live programme for building AI-powered automations with n8n, APIs, AI agents and cloud deployment.",
  tags: ["n8n", "AI workflows", "APIs", "AI agents", "Cloud deployment", "FastAPI"],
  includes: [
    "Live interactive classes",
    "Hands-on weekly projects",
    "Workflow templates and resources",
    "Certificate of completion",
    "Recordings and lifetime resource access",
    "WhatsApp and community support"
  ],
  outcomes: [
    "Build reliable n8n workflows from scratch",
    "Connect external tools through APIs and webhooks",
    "Add AI and LLM steps to business workflows",
    "Design basic AI agents with tools and memory",
    "Deploy automation infrastructure in the cloud",
    "Connect FastAPI services to automation systems"
  ],
  phases: [
    { number: "01", label: "Week 1", title: "Automation Foundations", items: ["Workflow automation principles", "n8n architecture", "Nodes, triggers and webhooks", "Real-world use cases"] },
    { number: "02", label: "Week 2", title: "APIs and Integrations", items: ["REST API basics", "GET, POST and PUT requests", "Connecting external systems", "First API workflow"] },
    { number: "03", label: "Week 3", title: "AI and LLM Workflows", items: ["Large language model basics", "Prompt design", "OpenAI and Azure OpenAI connections", "AI-powered workflow builds"] },
    { number: "04", label: "Week 4", title: "AI Agents in n8n", items: ["Agent concepts", "Tool use", "Memory and reasoning basics", "Support, invoice and assistant agents"] },
    { number: "05", label: "Week 5", title: "Cloud Deployment", items: ["AWS foundations", "Deploying n8n on EC2", "Storage with S3", "Secrets and environment variables"] },
    { number: "06", label: "Week 6", title: "Backend and Capstone", items: ["FastAPI basics", "Building an AI API", "Connecting FastAPI to n8n", "Final automation system"] }
  ]
};
