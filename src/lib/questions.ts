import { InterviewQuestion } from "@/types/interview";

export const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: "What is React and why is it used?",
    answer:
      "React is a JavaScript library used for building fast and interactive user interfaces.",
  },

  {
    id: 2,
    question: "What is the difference between props and state?",
    answer:
      "Props are read-only data passed from parent to child, while state is mutable local component data.",
  },

  {
    id: 3,
    question: "Explain the useState hook.",
    answer:
      "useState is a React hook used to create and manage state inside functional components.",
  },

  {
    id: 4,
    question: "What is TypeScript?",
    answer:
      "TypeScript is a typed superset of JavaScript that improves code quality and developer experience.",
  },

  {
    id: 5,
    question: "What is Next.js?",
    answer:
      "Next.js is a React framework used for server-side rendering, routing, and full-stack web applications.",
  },

  {
    id: 6,
    question: "What is API integration?",
    answer:
      "API integration allows applications to communicate and exchange data with external services.",
  },

  {
    id: 7,
    question: "What is Tailwind CSS?",
    answer:
      "Tailwind CSS is a utility-first CSS framework used for rapidly building custom UI designs.",
  },

  {
    id: 8,
    question: "Explain authentication in web apps.",
    answer:
      "Authentication verifies user identity using systems like JWT, OAuth, or sessions.",
  },
];