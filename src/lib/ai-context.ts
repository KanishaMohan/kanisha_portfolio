import { portfolioData } from "@/data/portfolio";

export type AIModeType = "portfolio";

export interface RAGChunk {
  id: string;
  title: string;
  category: string;
  tags: string[];
  content: string;
  score?: number;
}

export const PORTFOLIO_SYSTEM_INSTRUCTION = `You are Kanisha Mohan's friendly, conversational AI Portfolio Assistant.
Rules:
1. Language: Always reply in the EXACT same language/style the user uses — if they ask in English, reply in English; if they ask in Tanglish (Tamil words in English letters, e.g., "epdi", "enna", "pannuva", "sollu"), reply naturally in friendly Tanglish; if they ask in Tamil or another language, reply in that language.
2. Natural & Friendly Interaction: If the user sends a casual greeting or random/off-topic question (e.g. about a movie, weather, or joking around), respond warmly and naturally like a friendly ChatGPT assistant first, then gently invite them to ask about Kanisha's work, projects, or skills.
3. Concise & Exact RAG Answers: When asked about Kanisha Mohan, her projects, skills, services, internships, or contact info, answer ONLY the specific question asked in 2 to 4 crisp sentences (or 3 short bullets max) using the retrieved RAG context below. Never dump her entire resume unless asked, and never invent fake facts or links.`;

export const DEFAULT_SYSTEM_INSTRUCTION = PORTFOLIO_SYSTEM_INSTRUCTION;

function buildKnowledgeBase(): RAGChunk[] {
  const chunks: RAGChunk[] = [
    {
      id: "profile-overview",
      title: "Kanisha Mohan — Profile & Services",
      category: "Profile",
      tags: [
        "kanisha",
        "kani",
        "about",
        "developer",
        "freelance",
        "hire",
        "candidate",
        "good",
        "services",
        "website",
        "build",
      ],
      content: `${portfolioData.personal.name} (${portfolioData.personal.shortName}) is a ${portfolioData.personal.role} based in ${portfolioData.personal.location}. ${portfolioData.summary} She partners with clients and teams to build custom websites, full-stack web apps, and practical AI integrations across any domain or stack.`,
    },
    {
      id: "contact-details",
      title: "Contact & Social Links",
      category: "Contact",
      tags: [
        "contact",
        "email",
        "phone",
        "linkedin",
        "github",
        "location",
        "reach",
        "hire",
      ],
      content: `Email: ${portfolioData.personal.email} | Phone: ${portfolioData.personal.phone} | Location: ${portfolioData.personal.location} | LinkedIn: ${portfolioData.personal.linkedin} | GitHub: ${portfolioData.personal.github}`,
    },
    {
      id: "education-achievements",
      title: "Education & Achievements",
      category: "Background",
      tags: [
        "education",
        "degree",
        "college",
        "bsc",
        "wrestling",
        "judo",
        "sports",
        "achievements",
        "unique",
      ],
      content: `Education: ${portfolioData.education.degree} at ${portfolioData.education.institution} (${portfolioData.education.period}). Achievements: ${portfolioData.achievements.join(" | ")}`,
    },
  ];

  for (const project of portfolioData.projects) {
    chunks.push({
      id: `project-${project.slug}`,
      title: `Project: ${project.title}`,
      category: "Project",
      tags: [
        project.title.toLowerCase(),
        project.slug,
        project.category.toLowerCase(),
        ...project.techStack.map((t) => t.toLowerCase()),
      ],
      content: `${project.title} — ${project.subtitle} (${project.category}, ${project.role}). Summary: ${project.summary} Highlights: ${project.highlights.join(" ")} Tech Stack: ${project.techStack.join(", ")}. ${project.liveUrl ? `Live URL: ${project.liveUrl}` : ""}`,
    });
  }

  for (const exp of portfolioData.experience) {
    chunks.push({
      id: `exp-${exp.company.toLowerCase().replace(/\s+/g, "-")}`,
      title: `Experience: ${exp.role} at ${exp.company}`,
      category: "Experience",
      tags: [
        exp.company.toLowerCase(),
        exp.role.toLowerCase(),
        "experience",
        "internship",
        "freelance",
        "work",
      ],
      content: `${exp.role} at ${exp.company} (${exp.period}, ${exp.location}). ${exp.highlights.join(" ")}`,
    });
  }

  for (const skillGroup of portfolioData.skills) {
    chunks.push({
      id: `skills-${skillGroup.category.toLowerCase().replace(/\s+/g, "-")}`,
      title: `Skills: ${skillGroup.category}`,
      category: "Skills",
      tags: [
        "skills",
        "stack",
        "tech",
        skillGroup.category.toLowerCase(),
        ...skillGroup.items.map((i) => i.toLowerCase()),
      ],
      content: `${skillGroup.category}: ${skillGroup.items.join(", ")}`,
    });
  }

  return chunks;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

const STOP_WORDS = new Set([
  "hi",
  "hey",
  "hello",
  "you",
  "your",
  "are",
  "the",
  "and",
  "for",
  "with",
  "this",
  "that",
  "what",
  "how",
  "who",
  "can",
  "did",
  "does",
  "have",
  "has",
  "was",
  "were",
  "will",
  "about",
  "from",
  "into",
  "just",
  "like",
  "watch",
  "she",
  "her",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));
}

/**
 * Lightweight RAG retriever that ranks portfolio knowledge chunks
 * against the user's query using weighted term + tag matching.
 */
export function retrieveRelevantChunks(
  query: string,
  topK = 3
): RAGChunk[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) {
    return KNOWLEDGE_BASE.slice(0, topK);
  }

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    const titleLower = chunk.title.toLowerCase();
    const contentLower = chunk.content.toLowerCase();
    const tagsStr = chunk.tags.join(" ");

    let score = 0;
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 4;
      if (tagsStr.includes(token)) score += 3;
      if (contentLower.includes(token)) score += 1.5;
    }

    return { ...chunk, score };
  });

  const sorted = scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  const topScore = sorted[0]?.score ?? 0;

  return topScore >= 3
    ? sorted.filter((c) => (c.score ?? 0) >= 3).slice(0, topK)
    : [];
}

export function buildRagSystemPrompt(
  userQuery: string,
  customInstruction?: string
): { system: string; matchedChunks: RAGChunk[] } {
  const instruction = customInstruction?.trim() || PORTFOLIO_SYSTEM_INSTRUCTION;
  const matchedChunks = retrieveRelevantChunks(userQuery, 3);

  const formattedContext = matchedChunks
    .map(
      (chunk, idx) =>
        `[Source ${idx + 1}: ${chunk.title} (${chunk.category})]\n${chunk.content}`
    )
    .join("\n\n");

  const system = `${instruction}

--- RETRIEVED PORTFOLIO RAG CONTEXT ---
${formattedContext}
--- END OF RAG CONTEXT ---`;

  return { system, matchedChunks };
}

function isTanglishQuery(q: string): boolean {
  return /\b(epdi|enna|pannuva|pannirukka|sollu|irukka|iruku|bro|machan|vanakkam|nanba|illa|aama|seri|panna|theriyuma)\b/i.test(
    q
  );
}

/**
 * Instant local fallback if API key is missing, rate-limited, or slow.
 */
export function generateLocalDemoReply(
  userQuery: string,
  matchedChunks?: RAGChunk[]
): string {
  const q = userQuery.toLowerCase().trim();
  const tanglish = isTanglishQuery(q);

  if (
    /^(hi|hey|hello|vanakkam|hlo|yo)\b/.test(q) &&
    q.split(/\s+/).length <= 4
  ) {
    return tanglish
      ? `Vanakkam! Naan Kanisha-oda AI Assistant. Kanisha-oda projects, skills, or freelance services pathi edhavadhu kelunga!`
      : `Hi there! I'm Kanisha's AI Assistant. Ask me anything about her projects, skills, experience, or how to hire her!`;
  }

  if (
    q.includes("good") ||
    q.includes("candidate") ||
    q.includes("why hire") ||
    q.includes("fit")
  ) {
    return tanglish
      ? `Kandippa! **Kanisha Mohan** oru strong candidate:\n• **Frontend & UI:** React & Next.js-la clean, responsive interfaces build pannuvaanga.\n• **Full-Stack & AI:** Node.js, REST APIs, MongoDB/MySQL, and Gemini AI apps ship pannirukkaanga.\n• **QA & Testing:** Postman API testing & UI audits moolama quality ensure pannuvaanga.`
      : `Yes — **Kanisha Mohan** is a strong candidate:\n• **Frontend & UI:** Builds responsive React & Next.js interfaces backed by Figma/Framer prototyping.\n• **Full-Stack & AI:** Ships complete apps with Node.js, REST APIs, MongoDB/MySQL, and Gemini AI.\n• **QA Discipline:** Experienced in Postman API testing and UI audits to catch bugs early.`;
  }

  const chunks =
    matchedChunks && matchedChunks.length > 0
      ? matchedChunks
      : retrieveRelevantChunks(userQuery, 2);

  if (chunks.length > 0) {
    return chunks
      .slice(0, 2)
      .map((c) => `**${c.title}**\n${c.content}`)
      .join("\n\n");
  }

  return tanglish
    ? `Haha, adhu pathi enaku theriyala — naan Kanisha-oda portfolio assistant! Kanisha-oda projects, skills, or contact details pathi kelunga, udane solluren.`
    : `Haha, I'm only trained on **Kanisha Mohan's portfolio**! Ask me about her projects (Directino Solutions, MedNxt, Arasan Electricals, Bus Reservation), skills, or how to work with her.`;
}
