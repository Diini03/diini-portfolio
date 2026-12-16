import type { Project, ProjectDetails } from "../types";
import { projectDetails } from "./projectDetails";

type Card = {
  slug: string;
  title: string;
  description: string;
  label: string;
  cover?: string;
  coverDark?: string;
  liveUrl?: string;
};

const IMG = "/images/projects";

const groups: { name: string; projects: Card[] }[] = [
  {
    name: "Business Intelligence",
    projects: [
      {
        slug: "somalia-displacement-forecast",
        title: "Somalia Displacement Forecast Dashboard",
        description:
          "Power BI dashboard analyzing 8.03M displaced people across 20+ Somali districts — conflict, drought and flood, with forecast vs. actual comparison.",
        label: "Power BI · DAX · Power Query",
        cover: `${IMG}/powerbi/somalia-displacement-forecast.png`,
      },
      {
        slug: "somalia-idps-unhcr",
        title: "Somalia IDPs Movement Dashboard (UNHCR-PRMN)",
        description:
          "Interactive Power BI dashboard exploring internal displacement flows in Somalia using the UNHCR-PRMN August 2023 dataset.",
        label: "Power BI · DAX · Power Query",
        cover: `${IMG}/powerbi/somalia-idps-unhcr.png`,
      },
    ],
  },
  {
    name: "Data Analysis",
    projects: [
      {
        slug: "world-happiness-analysis",
        title: "World Happiness Report Analysis (2008–2021)",
        description: "Trends across 2,363 data points exploring GDP, social support, freedom, and corruption.",
        label: "Python · Pandas · Seaborn",
      },
      {
        slug: "covid-19-analysis",
        title: "Covid-19 Analysis & Visualization",
        description: "Global COVID-19 data across 209 countries using interactive Plotly visualizations.",
        label: "Python · Plotly · Pandas",
      },
      {
        slug: "netflix-data-analysis",
        title: "Netflix Data Analysis & Visualization",
        description: "Analysis of 8,807 Netflix titles exploring content distribution and trends over time.",
        label: "Python · Pandas · EDA",
      },
    ],
  },
  {
    name: "Machine Learning",
    projects: [
      {
        slug: "displacement-severity-predictor",
        title: "Displacement Severity Predictor",
        description:
          "Machine learning model trained on 3,091 real displacement events across Somalia, predicting whether an incoming event will displace more than 50 people before it peaks — with a live interactive tool anyone can test.",
        label: "Machine Learning · Live Tool",
        liveUrl: "https://displacement-som.diinikahiye.online/",
      },
      {
        slug: "fall-armyworm-detection",
        title: "Fall Armyworm Leaf Disease Detection",
        description:
          "Deep learning image classification achieving 99.07% accuracy to detect Fall Armyworm damage on maize leaves.",
        label: "Python · TensorFlow · CNN",
      },
    ],
  },
  {
    name: "Product Engineering",
    projects: [
      {
        slug: "kulmid",
        title: "Kulmid — Event Management Platform",
        description:
          "Full-featured event management web app with registration, attendee management, invitations, and ticketing.",
        label: "React · TypeScript · Supabase",
        cover: `${IMG}/kulmid-light.png`,
        coverDark: `${IMG}/kulmid-dark.png`,
        liveUrl: "https://www.kulmid.com/",
      },
      {
        slug: "nadiifi-data",
        title: "NadiifiData — No-Code Data Cleaning",
        description:
          "Clean, profile, analyze, and visualize your datasets with zero code. Turn messy data into dashboards in minutes.",
        label: "React · TypeScript · In-Browser Analytics",
        cover: `${IMG}/nadiifidata.png`,
        liveUrl: "https://nadiifi-data.diinikahiye.online/",
      },
      {
        slug: "learndata",
        title: "LearnData — Data Analysis in Somali",
        description:
          "Learn Data Analysis in Somali through notes, cheat sheets, projects, and practical examples.",
        label: "React · TypeScript · Content Platform",
        cover: `${IMG}/learndata.png`,
        liveUrl: "https://learndata.diinikahiye.online/",
      },
    ],
  },
  {
    name: "SQL & Business Analysis",
    projects: [
      {
        slug: "sql-business-analysis",
        title: "SQL Business Data Analysis",
        description:
          "Analyzed ~10,000 retail sales transactions in SQL Server to answer real business questions — profitability by region, category performance, discount impact, and loss-making sub-categories.",
        label: "SQL · SSMS · Business Analysis",
      },
    ],
  },
];

/** What the home page "Selected Work" showed, per project. */
const home: Record<string, Pick<ProjectDetails, "homeRank" | "homeTitle" | "homeDescription" | "metric"> & { featured?: boolean }> = {
  "displacement-severity-predictor": {
    featured: true,
    homeRank: 1,
    homeDescription:
      "ML model trained on 3,091 real displacement events in Somalia — predicts whether an event will displace more than 50 people before it peaks.",
    metric: "3,091 events · Live interactive tool",
  },
  "covid-19-analysis": {
    featured: true,
    homeRank: 2,
    homeDescription: "Global COVID-19 data across 209 countries with interactive Plotly visualizations.",
    metric: "209 countries · Python · Plotly",
  },
  "somalia-displacement-forecast": {
    homeRank: 3,
    homeDescription:
      "Power BI dashboard on 8.03M displaced people across 20+ districts — conflict, drought and flood, with forecast vs. actual.",
    metric: "8.03M people · 20+ districts · Power BI",
  },
  "somalia-idps-unhcr": {
    homeRank: 4,
    homeTitle: "Somalia IDPs Movement (UNHCR-PRMN)",
    homeDescription:
      "Interactive Power BI dashboard exploring internal displacement flows in Somalia using the UNHCR-PRMN 2023 dataset.",
    metric: "UNHCR-PRMN · DAX · Power Query",
  },
  "fall-armyworm-detection": {
    homeRank: 5,
    homeDescription:
      "Deep learning image classification using CNNs to detect Fall Armyworm damage on maize leaves. PyCon Somalia 2025.",
    metric: "99.07% accuracy across 5 CNN models",
  },
  "world-happiness-analysis": {
    homeRank: 6,
    homeTitle: "World Happiness Report (2008–2021)",
    homeDescription: "Trends across 2,363 data points exploring GDP, social support, freedom, and corruption.",
    metric: "Python · Pandas · Seaborn",
  },
  kulmid: {
    homeRank: 7,
    homeDescription:
      "Full-featured event management app with registration, attendee management, and ticketing.",
    metric: "React · TypeScript · Supabase",
  },
};

export const defaultProjects: Project[] = groups.flatMap((g, gi) =>
  g.projects.map((c, pi): Project => {
    const d = projectDetails[c.slug];
    const h = home[c.slug];
    const details: ProjectDetails = {
      coverDark: c.coverDark,
      onHome: !!h,
      homeRank: h?.homeRank,
      homeTitle: h?.homeTitle,
      homeDescription: h?.homeDescription,
      metric: h?.metric,
    };
    if (d) {
      Object.assign(details, {
        fullTitle: d.title !== c.title ? d.title : undefined,
        date: d.date,
        longDescription: d.description,
        role: d.role,
        tags: d.tags,
        tools: d.tools,
        stackEntries: d.stack,
        charts: d.charts,
        highlights: d.highlights,
        keyInsight: d.keyInsight,
        codeFile: d.codeFile,
        codeContent: d.codeContent,
        competitionName: d.competitionName,
        competitionUrl: d.competitionUrl,
      });
    }
    return {
      slug: c.slug,
      title: c.title,
      description: c.description,
      category: g.name,
      stack: c.label.split(" · "),
      cover_url: c.cover ?? null,
      live_url: c.liveUrl ?? null,
      github_url: d?.githubUrl ?? null,
      body: "",
      featured: !!h?.featured,
      published: true,
      sort_order: (gi + 1) * 10 + pi,
      details: JSON.parse(JSON.stringify(details)),
    };
  }),
);

export const defaultProjectCategories = groups.map((g) => g.name);
