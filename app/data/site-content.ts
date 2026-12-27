export const navigationItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Approach", href: "#approach" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Credentials", href: "#credentials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const frequentlyAskedQuestions = [
  {
    question: "What technologies do you work with?",
    answer:
      "My core stack includes React, Angular, TypeScript, Node.js, Express, MongoDB, SQL Server, Tailwind CSS, REST APIs, API integrations, JWT authentication, Zod validation, and cloud deployment platforms.",
  },
  {
    question: "What opportunities are you open to?",
    answer:
      "I am open to junior frontend or full-stack roles, internships, freelance work, and remote collaboration. I am based in Lahore, Pakistan.",
  },
  {
    question: "What are you currently learning?",
    answer:
      "I am strengthening my Next.js, advanced TypeScript, Python, testing, and software-quality skills through practical work.",
  },
] as const;

export const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: frequentlyAskedQuestions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};
