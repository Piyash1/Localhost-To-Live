// All products data - matches schema.ts structure
export const allProducts = [
  {
    id: 1,
    name: "AsteroidMart",
    slug: "asteroid-mart",
    tagline: "Next Ecommerce Platform",
    description:
      "AsteroidMart is a fullstack ecommerce platform built with Django REST Framework for the backend and Next.js for the frontend. ",
    websiteUrl: "https://asteroidmart.vercel.app/",
    tags: ["Next.js", "Django", "Full Stack"],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    approvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 1200,
  },
  {
    id: 2,
    name: "Horizonix",
    slug: "horizonix",
    tagline: "Social Media Platform",
    description:
      "Horizonix is a modern social media platform designed to bring people together, spark meaningful interactions, and empower communities.",
    websiteUrl: "https://horizonix.vercel.app/",
    tags: ["React.js", "Django", "Full Stack"],
    createdAt: new Date("2024-01-18"),
    approvedAt: new Date("2024-01-19"),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 1000,
  },
  {
    id: 3,
    name: "AstroChat",
    slug: "astrochat",
    tagline: "Real-time Messaging Platform",
    description:
      "AstroChat is a fast, reliable, and modern real-time messaging platform built for seamless conversations.",
    websiteUrl: "https://astrochat-seven.vercel.app/",
    tags: ["Django", "Next.js", "WebSocket", "Full Stack"],
    createdAt: new Date("2024-01-20"),
    approvedAt: new Date("2024-01-21"),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 800,
  },
  {
    id: 4,
    name: "ForecastFlow",
    slug: "forecastflow",
    tagline: "Stock Prediction Portal",
    description:
      "ForcastFlow is an intuitive stock prediction portal that leverages advanced machine learning to forecast market trends, empowering users with data-driven insights for smarter investment decisions and informed trading strategies in real-time.",
    websiteUrl: "https://forecastflow-5r9u.onrender.com/",
    tags: ["Python", "Machine Learning", "Data Science", "Full Stack"],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    approvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 523,
  },
  {
    id: 5,
    name: "TaskNest",
    slug: "tasknest",
    tagline: "Task Management Platform",
    description:
      "TaskNest is a task management platform that helps you manage your tasks and projects efficiently.",
    websiteUrl: "https://tasknest-kibp.onrender.com/",
    tags: ["Django", "HTML", "CSS", "JavaScript", "Full Stack"],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    approvedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 612,
  },
  {
    id: 6,
    name: "FutureRoots",
    slug: "futureroots",
    tagline: "Community-driven Development Foundation",
    description:
      "FutureRoots is a community-driven development foundation dedicated to empowering our village with sustainable growth and opportunities. ",
    websiteUrl: "https://futureroots.onrender.com/",
    tags: ["Django", "HTML", "CSS", "JavaScript", "Full Stack"],
    createdAt: new Date("2024-01-28"),
    approvedAt: new Date("2024-01-29"),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 234,
  },
  {
    id: 7,
    name: "Portfolio",
    slug: "portfolio",
    tagline: "Portfolio Website",
    description:
      "This is my personal portfolio website that help others to know about me and my works.",
    websiteUrl: "https://moniruzzamanpiyash.netlify.app/",
    tags: ["React.js", "Tailwind CSS", "Framer Motion", "Gsap"],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    approvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: "approved" as const,
    submittedBy: "moniruzzamanpiyash@gmail.com",
    voteCount: 700,
  },
];