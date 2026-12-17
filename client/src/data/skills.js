export const SKILL_DOMAINS = [
  {
    id: 'genai',
    label: 'Gen AI & Agents',
    description:
      'Production LLM orchestration, vector retrieval, schema-validated extraction, and multi-agent state graphs.',
    skills: [
      { name: 'LangGraph', note: 'Stateful multi-agent workflows & routing' },
      { name: 'LangChain', note: 'Chain & tool orchestration abstractions' },
      { name: 'FAISS', note: 'Dense vector indexing for grounded RAG' },
      { name: 'RAG Pipelines', note: 'Retrieval-augmented generation with guardrails' },
      { name: 'Pydantic v2', note: 'Strict structured LLM output validation' },
      { name: 'OpenAI / OpenRouter', note: 'Chat completions & structured prompting' },
      { name: 'Prompt Engineering', note: 'System framing, constraints & evals' },
      { name: 'FastAPI', note: 'High-throughput Python AI service endpoints' },
    ],
  },
  {
    id: 'ml',
    label: 'ML & Data',
    description:
      'Leakage-free tabular modeling, feature analysis, and classical supervised/unsupervised ML algorithms.',
    skills: [
      { name: 'Python', note: 'Core AI/ML and backend scripting language' },
      { name: 'Scikit-learn', note: 'Leakage-free preprocessing & modeling pipelines' },
      { name: 'Linear & Logistic Regression', note: 'Interpretable baseline predictors' },
      { name: 'Ridge & Lasso', note: 'L2/L1 regularized linear modeling' },
      { name: 'Decision Trees & Random Forest', note: 'Non-linear ensemble classification & regression' },
      { name: 'K-Means Clustering', note: 'Unsupervised segmentation & profiling' },
      { name: 'Pandas & NumPy', note: 'Vectorized data wrangling & feature engineering' },
      { name: 'Matplotlib', note: 'Exploratory & diagnostic visualizations' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & 3D',
    description:
      'Responsive interfaces, predictable Redux state, scroll choreography, and interactive WebGL canvases.',
    skills: [
      { name: 'React.js', note: 'Component architecture & React 19 apps' },
      { name: 'Redux Toolkit', note: 'Predictable state slices & async thunks' },
      { name: 'JavaScript (ES2024)', note: 'Modern browser & async application logic' },
      { name: 'Tailwind CSS', note: 'Design tokens & utility-first responsive UI' },
      { name: 'Motion / Framer Motion', note: 'Declarative UI transitions & modals' },
      { name: 'GSAP & Lenis', note: 'Scroll-triggered timelines & smooth scroll' },
      { name: 'Three.js / R3F', note: 'Declarative 3D scenes & custom GLSL shaders' },
      { name: 'HTML5 & CSS3', note: 'Semantic accessible document foundations' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend, DB & Cloud',
    description:
      'RESTful services, real-time sockets, authentication, relational/NoSQL storage, and versioned delivery.',
    skills: [
      { name: 'Node.js & Express.js', note: 'MERN API servers & middleware pipelines' },
      { name: 'REST APIs', note: 'Clean resource contracts & status semantics' },
      { name: 'WebSockets', note: 'Real-time updates & bi-directional events' },
      { name: 'JWT & Google OAuth', note: 'Stateless auth & role-scoped route guards' },
      { name: 'MongoDB', note: 'Document schemas & Mongoose modeling' },
      { name: 'MySQL', note: 'Relational schemas & analytical SQL queries' },
      { name: 'AWS', note: 'Cloud deployment & resource hosting' },
      { name: 'Git & GitHub', note: 'Branching, PR workflows & version control' },
    ],
  },
]

export const ENGINEERING_PILLARS = [
  {
    id: 'rag-guardrails',
    eyebrow: '01 / Grounded Intelligence',
    title: 'RAG & Structured Extraction',
    description:
      'Combining FAISS vector retrieval with Pydantic v2 schema validation and code-enforced guardrails so LLM responses remain verifiable and deterministic.',
    tags: ['FAISS', 'Pydantic v2', 'RAG'],
  },
  {
    id: 'agentic-systems',
    eyebrow: '02 / Multi-Agent Flow',
    title: 'Stateful Agentic Workflows',
    description:
      'Orchestrating multi-step reasoning, routing, and tool execution with LangGraph and LangChain exposed cleanly over FastAPI endpoints.',
    tags: ['LangGraph', 'LangChain', 'FastAPI'],
  },
  {
    id: 'fullstack-craft',
    eyebrow: '03 / Full-Stack Delivery',
    title: 'Production Web Interfaces',
    description:
      'Shipping end-to-end React, Redux Toolkit, Node.js, and Python applications with clean auth, streaming UX, and leakage-free ML foundations.',
    tags: ['React 19', 'Node.js', 'Scikit-learn'],
  },
]
