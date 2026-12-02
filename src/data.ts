// All content comes from Vu's CV (Europass version, Nov 2026). Edit here, not in components.

export const profile = {
  name: 'Tran Chi Vu',
  role: 'AI Engineer · Researcher',
  location: 'Hanoi, Vietnam',
  headline: 'Building LLM agents you can actually trust.',
  intro:
    "I'm a fourth-year IT student in the Vietnam–France programme at HUST. I work on multi-agent LLM systems, retrieval-augmented generation and agentic AI — and I care most about one question: when should we trust what an AI system says?",
  email: 'tranchivu171@gmail.com',
  github: 'https://github.com/Chivu171',
  linkedin: 'https://www.linkedin.com/in/tran-vu-ai',
  available: 'Open to AI / ML internships',
}

export const stats = [
  { value: 3.47, decimals: 2, suffix: '/4', label: 'GPA at HUST' },
  { value: 4, decimals: 0, suffix: '', label: 'AI projects built, solo and in teams' },
  { value: 7, decimals: 1, suffix: '', label: 'IELTS · I also speak French (B1)' },
  { value: 3, decimals: 0, suffix: 'rd', label: 'prize, Cloud Programming World Cup (Japan)' },
]

export const research = [
  {
    tag: 'Lead author · manuscript in preparation',
    title: 'Does Explicit Conflict Resolution Help Multi-Agent LLM Trading?',
    subtitle: 'A controlled comparison with CryptoTrade',
    points: [
      'Conceived the idea, designed the multi-agent system and reimplemented the CryptoTrade baseline.',
      'Committed the evaluation plan before running the held-out test, so the result could not be tuned after the fact.',
      'Found that explicit conflict resolution did not beat the baseline — and showed why: agent debate reduces disagreement without resolving it.',
    ],
    stack: ['LLM agents', 'Multi-agent debate', 'Evaluation design', 'Python'],
    metric: null as { value: string; label: string } | null,
  },
  {
    tag: 'Research Assistant · NLP Lab, HUST',
    title: 'Fast extractive summarisation that holds up',
    subtitle: 'BigPatent & CNN/DailyMail',
    points: [
      'Benchmarked TF-IDF, TextRank and cosine similarity with MMR for extractive summarisation.',
      'Cosine + MMR came within ~1.4 BERTScore F1 of PEGASUS while running ~5× faster.',
    ],
    stack: ['NLP', 'Summarisation', 'BERTScore', 'PEGASUS'],
    metric: { value: '~5×', label: 'faster than PEGASUS at near-equal quality' } as { value: string; label: string } | null,
  },
]

export const projects = [
  {
    name: 'LumiLab',
    kicker: 'Tech lead · team of 4',
    description:
      'An agentic AI system that explains medical lab results in plain language. Photos of lab reports go through OCR into a RAG pipeline with hybrid retrieval, human-in-the-loop review and safeguards against unreliable answers.',
    highlights: ['OCR → RAG pipeline', 'Human-in-the-loop', 'Hybrid retrieval'],
    metric: { value: '1,400+', label: 'automated tests' } as { value: string; label: string } | null,
    stack: ['FastAPI', 'LangGraph', 'ChromaDB', 'OpenCV', 'Vision-LLM', 'Next.js', 'Docker'],
    link: null as string | null,
    featured: true,
  },
  {
    name: 'Lexce AI tools',
    kicker: 'Internship · VinUniversity',
    description:
      'AI tools for the VinUniversity admissions website: an OCR pipeline that reads applicant documents and auto-fills application forms, and an LLM chatbot that answers admissions questions.',
    highlights: ['OCR auto-fill', 'Admissions chatbot'],
    metric: null,
    stack: ['LLM', 'OCR', 'RAG', 'Python'],
    link: null,
    featured: false,
  },
  {
    name: 'InsightAI',
    kicker: 'Personal project',
    description:
      'Question answering over academic documents: hybrid keyword + dense retrieval fused with RRF, cross-encoder reranking, intent-based routing and multi-turn query rewriting.',
    highlights: ['Hybrid retrieval + RRF', 'Cross-encoder rerank'],
    metric: null,
    stack: ['LangChain', 'FAISS', 'Sentence Transformers', 'FastAPI'],
    link: 'https://github.com/Chivu171/InsightAI',
    featured: false,
  },
  {
    name: 'ML-WAF',
    kicker: 'ML engineer · team of 2',
    description:
      'An evolutionary algorithm with an adaptive mutation engine that evolves SQL-injection payloads, guided by ML-predicted bypass probability, to stress-test web application firewalls.',
    highlights: ['Evolutionary search', 'ML-guided mutation'],
    metric: null,
    stack: ['Python', 'Random Forest', 'Decision Trees'],
    link: 'https://github.com/Chivu171/ML-WAF',
    featured: false,
  },
]

export const experience = [
  {
    period: '10/2026 – 11/2026',
    role: 'Software Engineer Intern',
    org: 'Samsung SDSV',
    detail: 'Data structures and algorithms training: graph traversal, recursion and backtracking under timed conditions, with complexity analysis.',
  },
  {
    period: '07/2026 – 10/2026',
    role: 'AI Trainee & Intern',
    org: 'VinGroup AI Practical Talent Program (Batch 3) · Lexce AI, VinUniversity',
    detail: 'Selected for intensive end-to-end AI system training, then a 6-week internship building the OCR auto-fill tool and admissions chatbot.',
  },
  {
    period: '04/2025 – 04/2026',
    role: 'Research Assistant',
    org: 'NLP Lab, HUST',
    detail: 'Extractive summarisation benchmarks on BigPatent and CNN/DailyMail; comparison against PEGASUS with BERTScore.',
  },
  {
    period: '09/2023 – present',
    role: 'Information Technology',
    org: 'Hanoi University of Science and Technology · Vietnam–France programme',
    detail: 'GPA 3.47/4.0. Selected courses: Introduction to AI (A), Embedded Systems (A+), Operating Systems (A), Database (A), Computer Vision (B).',
  },
]

export const awards = [
  { year: '2026', title: '3rd Prize (team)', org: '14th Cloud Programming World Cup · FORUM8, award ceremony in Tokyo' },
  { year: '2026', title: 'Selected, Batch 3', org: 'VinGroup AI Practical Talent Development Program' },
  { year: '—', title: 'Top 60 of ~2,000', org: 'DataForLife Hackathon' },
  { year: '2025', title: 'HUST Delegate', org: 'AOTULE International Student Workshop · Tsinghua University, Beijing' },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'C', 'SQL', 'TypeScript'] },
  { group: 'AI / ML', items: ['PyTorch', 'scikit-learn', 'Transformers', 'LangChain', 'LangGraph', 'RAG', 'LLM agents'] },
  { group: 'Retrieval & vision', items: ['FAISS', 'ChromaDB', 'OpenCV', 'Vision-LLM', 'OCR'] },
  { group: 'Engineering', items: ['FastAPI', 'REST APIs', 'React', 'Next.js', 'Docker', 'Git', 'n8n'] },
]

export const languages = [
  { name: 'Vietnamese', level: 'Native' },
  { name: 'English', level: 'IELTS 7.0' },
  { name: 'French', level: 'TCF B1' },
]
