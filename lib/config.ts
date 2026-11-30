// Everything personal lives here. The GitHub username comes from the GITHUB_USERNAME env var.
export const SITE = {
  name: 'Ritik',
  title: 'Ritik, Machine Learning Engineer',
  description: 'Ritik is a machine learning engineer in Gurugram who takes models from notebooks to production services.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  github: process.env.GITHUB_USERNAME || 'heyyitsritik',
  emails: ['thakurritik870@gmail.com', 'ritikalt291@gmail.com'],
  linkedin: 'https://www.linkedin.com/in/thakuritik870/',
  resume: '/Ritik_Machine_Learning_Engineer_Resume.pdf',
  pinned: ['wealth-advisor-assistant-project'], // shown first, with a badge
  hideRepos: ['heyyitsritik'],                  // e.g. the profile README repo
  showForks: false,
};

export type CaseStudy = {
  problem: string;
  architecture: string[];                        // short steps, rendered as a numbered list
  decisions: { title: string; body: string }[];  // technical decisions and trade-offs
  outcome: string;
};
// Optional per-repo overrides, keyed by repository name. Repos without an entry still get an
// automatic cover and an auto-generated detail page (README, languages, recent commits).
export const PROJECTS: Record<string, { tagline?: string; accent?: number; caseStudy?: CaseStudy }> = {
  // 'wealth-advisor-assistant-project': {
  //   tagline: 'One line on what it does.',
  //   accent: 160, // hue 0-360 for the cover
  //   caseStudy: { problem: '...', architecture: ['...'], decisions: [{ title: '...', body: '...' }], outcome: '...' },
  // },
};

export const STACK: [string, string[]][] = [
  ['Languages', ['Python', 'SQL']],
  ['Machine learning', ['PyTorch', 'Keras', 'Scikit-learn', 'NLP']],
  ['GenAI', ['LangChain', 'ChromaDB', 'RAG', 'Sentence-Transformers']],
  ['MLOps and backend', ['FastAPI', 'Docker', 'GitHub Actions', 'REST APIs', 'Model serving']],
  ['Cloud', ['AWS (EC2, ECS, S3, CloudWatch)', 'GCP']],
];

export const EXPERIENCE = [
  { role: 'Independent ML / MLOps Engineer', org: 'ML engineering and GenAI projects', place: 'Remote', when: 'Jul 2024 to present', points: [
    'Built and deployed containerized inference services with FastAPI, PyTorch, Docker and AWS ECS, including batch inference, CI/CD, autoscaling and alerting.',
    'Built an end-to-end document Q&A system with LangChain, ChromaDB and Sentence-Transformers: ingestion, chunking, embeddings, retrieval and grounded generation.',
    'Run production-style workflows for ML and GenAI apps with GitHub Actions, automated testing, monitoring and cloud deployment.'] },
  { role: 'Machine Learning Engineer', org: 'Argus System', place: 'Pune', when: 'May 2021 to Jun 2024', points: [
    'Designed, trained and deployed production classification pipelines in PyTorch, from preprocessing to inference. Accuracy rose 20% on key business tasks.',
    'Scaled ML serving on Google Cloud with load balancing, autoscaling and caching, cutting end-to-end latency by 30%.',
    'Tuned SQL across multi-terabyte datasets with indexing and query optimization, contributing to a 15% cut in operational expenses.',
    'Worked with data science, backend and product teams to ship research models as REST APIs with structured logging, error handling and monitoring.'] },
  { role: 'Data Analyst', org: 'Ediome Private Limited', place: 'New Delhi', when: 'Dec 2020 to Mar 2021', points: [
    'Designed and deployed RFID tracking infrastructure for real-time operational data, raising project efficiency by 55%.'] },
  { role: 'IoT Developer', org: 'W3DEV Private Limited', place: 'New Delhi', when: 'Mar 2018 to Jul 2018', points: [
    'Built Smart Dustbin and Smart Bag IoT prototypes with embedded sensors and microcontrollers, and improved prototyping workflow and team productivity by 20%.'] },
];
export const RECORD = ['B.Tech in Electronics and Communication, Sharda University, 2016 to 2020', 'Publication, IJSER, December 2021', 'Granted Indian patent, No. 567974 (2025)'];
