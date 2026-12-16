import type { AboutContent, CVData, GalleryContent, HomeContent } from "../types";
import { cv } from "@/data/cv";
import { dashboards, photos } from "@/data/dashboards";

export const defaultCv: CVData = { ...cv, resumeUrl: "" };

export const defaultAbout: AboutContent = {
  bio: [
    "I'm ==Diini M. Kahiye== — I work at the intersection of Data Science, Machine Learning, and AI.",
    "Using Python, SQL, and modern analytics tools like **Power BI**, **Tableau**, and **Excel**, I build projects that turn complex data into practical solutions.",
    "I'm a certified Data Visualization developer at freeCodeCamp, with real projects to back it up. [View Projects →](/projects)",
    "On the machine learning side, I've built a Fall Armyworm crop disease classifier, a Bitcoin analysis project, and I'm actively deepening my skills in statistics, supervised learning, and model building. The tools I work with include Python, Scikit-learn, Pandas, Matplotlib, Seaborn, SQL, and Power BI.",
    "Computer Science graduate from Somali National University, Mogadishu — continuously building, learning, and working on problems that matter.",
  ],
  photo: "/images/gallery/about-coffee.webp",
  linktreeUrl: "https://linktr.ee/diinicade",
  skills: [
    { name: "Languages", skills: ["Python", "SQL", "JavaScript", "TypeScript", "DAX"] },
    { name: "Data", skills: ["pandas", "matplotlib", "Power BI", "Excel"] },
    { name: "Databases", skills: ["MySQL", "SQLite", "Power Query"] },
    { name: "Web", skills: ["React", "HTML/CSS", "Node.js", "Tailwind CSS"] },
    { name: "AI Tools", skills: ["Cursor", "Lovable", "Warp"] },
    { name: "Tools", skills: ["Git", "Jupyter", "Streamlit", "WSL/Linux"] },
  ],
  certifications: [
    {
      name: "Data Analysis with Python",
      provider: "freeCodeCamp",
      year: "2024",
      logo: "/images/certifications/freecodecamp.png",
      url: "https://drive.google.com/file/d/1J2J4wXIgyM1MRpKoDnVCFdY38aanN41s/view?usp=drive_link",
    },
    {
      name: "Data Analyst Bootcamp",
      provider: "Analyst Builder — Alex The Analyst",
      year: "2025",
      logo: "/images/certifications/analyst-builder.png",
      url: "https://drive.google.com/file/d/1b-eNmSMsAanGKf1zRhw8bc3mr8gg8B5Z/view",
    },
    {
      name: "Google UX Design Certificate",
      provider: "Coursera",
      year: "2024",
      logo: "/images/certifications/coursera.png",
      url: null,
    },
  ],
};

export const defaultHome: HomeContent = {
  heroName: "Diini Kahiye",
  heroParagraphs: [
    "I work at the intersection of **Data Science**, **Machine Learning**, and **AI**.",
    "Using Python, SQL, and modern analytics tools like **Power BI**, **Tableau**, and **Excel**, I build projects that turn complex data into practical solutions.",
  ],
  githubUrl: "https://github.com/Diini03",
  linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
  projectTabs: [
    { label: "BI", category: "Business Intelligence" },
    { label: "ML", category: "Machine Learning" },
    { label: "Analysis", category: "Data Analysis" },
    { label: "Product", category: "Product Engineering" },
  ],
  stats: [
    { icon: "chart", value: "3+", label: "Years in Data", color: "primary" },
    { icon: "briefcase", value: "5+", label: "Projects", color: "blue" },
    { icon: "graduation", value: "BSc", label: "CS Graduate", color: "purple" },
    { icon: "check", value: "Open", label: "For Freelance", color: "green" },
  ],
  trajectory: [
    {
      kind: "learning",
      role: "Data Science & Machine Learning",
      org: "Goobo Labs · self-directed bootcamps",
      date: "Jun 2026 — Present",
      note: "Building ML models — CNNs, classification and applied deep learning projects.",
    },
    {
      kind: "learning",
      role: "Data Analytics",
      org: "Analyst Builder",
      date: "Oct 2024 — Present",
      note: "Python, SQL, Power BI and statistics, learned through hands-on projects.",
    },
    {
      kind: "education",
      role: "BSc Computer Science",
      org: "Somali National University",
      date: "2021 — 2026",
      note: "Focus on Data Science, Machine Learning and AI.",
    },
  ],
};

export const defaultGallery: GalleryContent = {
  intro:
    "Every dashboard here is built in Power BI, with the data shaped and cleaned in Power Query before modelling. Click any tile to view it larger.",
  tools: ["Power BI", "Power Query", "DAX"],
  dashboards,
  photosTitle: "Besides the work",
  photosIntro: "Besides my work, here are a few pictures of me.",
  photos,
};
