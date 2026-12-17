const projects = [
  {
    name: "Lucent",
    subtitle: "Personal Journaling App",
    badge: "Private Project",
    highlights: [
      "Developed a full-stack personal journaling app with a retro-inspired interface and PostgreSQL-backed journal storage.",
      "Implemented JWT-based authentication and an Express.js backend for personal journal management.",
      "Containerized the application with Docker and configured a GitHub Actions CI/CD pipeline; AWS deployment is planned.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Material UI",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    name: "MigrantHealth",
    subtitle: "Cloud-Based Health Record & Appointment System",
    highlights: [
      "Built a multi-clinic REST API for portable health IDs and medical records with role-based access control.",
      "Designed time-limited patient consent, one-time share codes, emergency access, and record-read audit logs.",
      "Implemented drug interaction checks using a curated table and optional Gemini / AWS Bedrock AI for brand names and misspellings.",
      "Deployed on EC2 with Docker Compose, NGINX, and private S3 presigned URLs; built a Flutter client with Claude Code.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Firebase Auth",
      "AWS (EC2, S3)",
      "Docker",
      "NGINX",
      "GitHub Actions",
      "Flutter",
    ],
  },
];

export default projects;
