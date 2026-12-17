export const links = {
  payment: "https://securepay.ikhokha.com/dmr22t2b1jjm2vd",
  linkedin: "https://www.linkedin.com/company/ace-the-academia/?viewAsMember=true",
  whatsapp: "https://wa.me/27739298456?text=Hi%2C%20I%20would%20like%20to%20register%20for%20the%20AI%20n8n%20Automation%20Bootcamp.",
  whatsappNumber: "27739298456",
  email: "aceacademia2022@gmail.com",
  phone: "073 929 8456",
};

export const company = {
  name: "Ace Group",
  legalName: "Ace Group of Companies",
  academy: "Ace the Academia",
  location: "South Africa",
  established: "2024",
  tagline: "Quality education and educational technology built from South Africa for Africa.",
};

export const services = [
  {
    slug: "education",
    number: "01",
    shortCode: "ED",
    name: "Academy",
    summary: "Transformative learning programmes, academic support and institutional training.",
    tagline: ["Transforming", "Learning", "Across Africa"],
    intro: "We partner with learners, schools, universities and organisations to make high-quality education more accessible, practical and measurable.",
    overview: [
      "Ace the Academia is built on the belief that access to quality learning should be practical, contextual and empowering.",
      "The division supports every stage of the learning journey, from foundational academic support to professional certification and corporate training.",
      "Our work combines curriculum design, facilitation and learner support so programmes are not only well presented, but useful in real life."
    ],
    pillars: [
      { title: "Curriculum Design", text: "Learning frameworks aligned to local needs and international standards." },
      { title: "Institution Partnerships", text: "Collaborative programmes for schools, colleges, universities and training centres." },
      { title: "Community Impact", text: "Education work designed to uplift learners and the communities around them." }
    ],
    offerings: [
      "K-12 academic support",
      "Professional certification",
      "Corporate training",
      "Curriculum consulting",
      "Learnerships and internships",
      "Assessment solutions"
    ],
    stats: ["5+ programme types", "South African reach", "Est. 2024"],
    quote: "Education is the infrastructure behind every future we want to build."
  },
  {
    slug: "educational-technology",
    number: "02",
    shortCode: "ET",
    name: "Educational Technology",
    summary: "Digital learning platforms, assessment tools and learner analytics.",
    tagline: ["Learning", "Meets", "The Digital Age"],
    intro: "We create education technology that helps learners, teachers and institutions deliver better outcomes with less friction.",
    overview: [
      "Ace Group Educational Technology connects pedagogy with digital product design.",
      "The division builds learning tools that support engagement, measurement, access and teacher visibility.",
      "Our platforms are designed for South African classrooms, homes and training environments where mobile access and offline resilience matter."
    ],
    pillars: [
      { title: "Learner Engagement", text: "Interactive experiences that make practice and progress easier to sustain." },
      { title: "Learning Analytics", text: "Dashboards that help educators spot gaps and support learners sooner." },
      { title: "Accessible Design", text: "Mobile-friendly, low-friction tools for varied devices and connectivity levels." }
    ],
    offerings: [
      "Learner management systems",
      "Adaptive learning engines",
      "Content authoring tools",
      "Digital assessment platforms",
      "Parent and learner portals",
      "EdTech consulting"
    ],
    stats: ["K-12 and beyond", "Digital learning", "Insight-led"],
    quote: "Technology should give teachers more time to teach and learners more room to grow."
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
