// app/lib/data.ts
export interface BlogPost {
  id: string;
  title: string;
  category: string;
  content: string;
  author: string;
  postedDate: string; // ISO date string
  readTime: string;   // e.g., "5 min read"
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Rise of Web Assembly",
    category: "Career Advice",
    content: "Exploring how WebAssembly is revolutionizing web performance and enabling new possibilities in browser-based applications.",
    author: "Alex Turner",
    postedDate: "2023-07-02",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "The Future of Neural Networks",
    category: "Tech Updates",
    content: "Deep dive into how neural networks are evolving and their impact on artificial intelligence applications.",
    author: "David Park",
    postedDate: "2023-07-05",
    readTime: "7 min read",
  },
  {
    id: "3",
    title: "Zero Trust Security Models",
    category: "Cybersecurity",
    content: "Understanding the implementation and benefits of zero trust architecture in modern security frameworks.",
    author: "Rachel Wong",
    postedDate: "2023-07-03",
    readTime: "6 min read",
  },
  {
    id: "4",
    title: "Breaking Into Data Science",
    category: "Data Science",
    content: "Essential skills and pathways to start your career in data science.",
    author: "Alex Turner",
    postedDate: "2023-07-02",
    readTime: "7 min read",
  },
  {
    id: "5",
    title: "UX Design Career Guide",
    category: "UX Design",
    content: "How to build a successful career in UX design from scratch.",
    author: "David Park",
    postedDate: "2023-07-05",
    readTime: "4 min read",
  },
  {
    id: "6",
    title: "Future of Cloud Computing",
    category: "Cloud Computing",
    content: "Latest developments in cloud technologies and their impact on business.",
    author: "Rachel Wong",
    postedDate: "2023-07-03",
    readTime: "7 min read",
  },
];