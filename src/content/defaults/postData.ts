// Built-in blog posts (the original site content).

interface ListPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
  linkedinUrl: string;
  featuredOnHome?: boolean;
  source?: "linkedin" | "medium";
  externalUrl?: string;
}

const list: ListPost[] = [
  {
    slug: "why-data-somalia-never-used",
    title: "Why Most Data in Somalia Never Gets Used",
    excerpt:
      "Every year, organizations arrive in Somalia with projects. Surveys, field assessments, household interviews. The report goes to the funder. The funder releases the next budget. The cycle repeats. If you go to the Humanitarian Data Exchange right now, you'll find 488 datasets for Somalia from 75 organizations — but who's actually using them to make decisions?",
    category: "data-analysis",
    date: "2026-06-20",
    readTime: "6 min read",
    tags: ["data", "somalia", "humanitarian"],
    linkedinUrl: "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22",
    source: "medium",
    externalUrl: "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22?sharedUserId=diiniyare74",
    featuredOnHome: true,
  },
  {
    slug: "correlation-vs-causation",
    title: "Correlation vs Causation — The mistake every beginner makes reading data",
    excerpt:
      "Correlation means two things move together. Causation means one is making the other happen. One line of Python finds correlation in seconds — understanding whether it actually means anything takes much longer.",
    category: "data-analysis",
    date: "2026-06-10",
    readTime: "5 min read",
    tags: ["data-analysis", "statistics", "fundamentals"],
    linkedinUrl: "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4",
    source: "medium",
    externalUrl: "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4?sharedUserId=diiniyare74",
    featuredOnHome: true,
  },
  {
    slug: "what-is-a-model",
    title: "What is a model — and why two AIs can give you completely different answers?",
    excerpt:
      "Ask ChatGPT and Claude the same question and the answers can be completely different. Neither is broken — the reason comes down to one word most people have heard but never fully understood: Model.",
    category: "machine-learning",
    date: "2026-05-30",
    readTime: "6 min read",
    tags: ["ai", "machine-learning", "fundamentals"],
    linkedinUrl: "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669",
    source: "medium",
    externalUrl: "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669?sharedUserId=diiniyare74",
    featuredOnHome: true,
  },
  {
    slug: "what-makes-dataset-useful",
    title: "What Makes a Dataset Actually Useful?",
    excerpt:
      "A dataset can look complete and still be useless. Rows fill the screen, columns line up neatly, and then you start asking real questions — and the cracks show. Missing values, cryptic labels, fields that have nothing to do with what you're trying to answer.",
    category: "data-analysis",
    date: "2026-05-12",
    readTime: "4 min read",
    tags: ["data-analysis", "data-quality", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    source: "linkedin",
  },
  {
    slug: "ml-learn-from-mistakes",
    title: "How Machine Learning Models Learn From Mistakes",
    excerpt:
      "Machine learning models learn the way humans do — by being wrong first. Early predictions are weak. Then feedback arrives, errors get measured, and the model adjusts. Over many iterations, patterns sharpen and errors shrink.",
    category: "machine-learning",
    date: "2026-04-28",
    readTime: "5 min read",
    tags: ["machine-learning", "model-training", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    source: "linkedin",
  },
  {
    slug: "ml-make-predictions",
    title: "How Machine Learning Models Make Predictions",
    excerpt:
      "Why should anyone trust a number a model spits out? Because it isn't a guess. Behind every prediction is a methodical process — the model reads the input, compares it to patterns it learned, weighs the evidence, and attaches a confidence score.",
    category: "machine-learning",
    date: "2026-04-10",
    readTime: "5 min read",
    tags: ["machine-learning", "predictions", "explainability"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    source: "linkedin",
  },
  {
    slug: "tech-trends-2025",
    title: "Top 5 Emerging Tech Trends of 2025",
    excerpt:
      "The future is arriving faster than the headlines. From agentic AI that plans and executes on its own, to synthetic media that's indistinguishable from real footage, these five shifts aren't buzzwords — they're quietly reshaping how entire industries operate.",
    category: "tech",
    date: "2025-02-15",
    readTime: "4 min read",
    tags: ["ai", "technology", "trends"],
    linkedinUrl: "https://www.linkedin.com/posts/diinikahiye_top-5-emerging-tech-trends-of-2025-activity-7335583585871040514-HiK_?utm_source=share&utm_medium=member_desktop",
    source: "linkedin",
    featuredOnHome: true,
  },
  {
    slug: "ai-vs-ml",
    title: "AI vs ML — Quick Examples to Understand the Difference",
    excerpt:
      "Still mixing up AI and ML? You're not alone. AI is the big idea — machines doing things that look smart. ML is one specific way to get there: letting the machine learn the pattern instead of hand-coding the rules.",
    category: "tech",
    date: "2025-02-10",
    readTime: "3 min read",
    tags: ["ai", "machine-learning", "beginners"],
    linkedinUrl: "https://www.linkedin.com/posts/diinikahiye_whats-the-difference-between-ai-and-ml-activity-7332661785382072320-o10x?utm_source=share&utm_medium=member_desktop",
    source: "linkedin",
    featuredOnHome: true,
  },
  {
    slug: "data-career-tips",
    title: "7 Underappreciated Data Career Tips",
    excerpt:
      "These aren't motivational quotes. They're the lessons that don't make it into bootcamp curricula — drawn from real work, mentor conversations, and the parts of 'Build a Career in Data Science' that actually stuck.",
    category: "career",
    date: "2025-03-28",
    readTime: "5 min read",
    tags: ["career", "data-science", "tips"],
    linkedinUrl: "https://www.linkedin.com/posts/diinikahiye_7-data-career-tips-nobody-talks-about-activity-7325470658199543810-kRcC?utm_source=share&utm_medium=member_desktop",
  },
  {
    slug: "sql-joins",
    title: "7 Things I Wish I Knew About SQL JOINs",
    excerpt:
      "If JOINs confuse you, that's normal — they confused me too. A handful of simple ideas would have shortened the learning curve: stop using SELECT *, picture the JOIN types visually, think in relationships before syntax.",
    category: "tutorials",
    date: "2025-03-15",
    readTime: "4 min read",
    tags: ["sql", "database", "beginners"],
    linkedinUrl: "https://www.linkedin.com/posts/diinikahiye_7-things-i-wish-i-knew-about-sql-joins-activity-7319615813366263809-VN07?utm_source=share&utm_medium=member_desktop",
  },
];

interface DetailPost {
  title: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  linkedinUrl: string;
  content: string;
  highlights?: string[];
  references?: { title: string; url: string }[];
  source?: "linkedin" | "medium";
  externalUrl?: string;
}

const detail: Record<string, DetailPost> = {
  "why-data-somalia-never-used": {
    title: "Why Most Data in Somalia Never Gets Used",
    date: "2026-06-20",
    readTime: "6 min read",
    category: "data-analysis",
    tags: ["data", "somalia", "humanitarian"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/why-most-data-in-somalia-never-gets-used-c88889eb3f22?sharedUserId=diiniyare74",
    content: `Every year, organizations arrive in Somalia with projects. Before the work starts, data gets collected. Surveys, field assessments, household interviews. After the project ends, more data gets collected. Did it work. How many people were reached.

That data gets cleaned, visualized and put into a report. The report goes to the funder. The funder releases the next budget. The cycle repeats.

If you go to the Humanitarian Data Exchange right now, you will find 488 datasets for Somalia from 75 organizations. Food prices, displacement, population movement, health indicators. All collected, processed and published.

But who is actually using it to make decisions?`,
    highlights: [
      "Data is collected for reports, not for decisions",
      "488 open datasets exist for Somalia — most sit unused",
    ],
  },
  "correlation-vs-causation": {
    title: "Correlation vs Causation",

    date: "2026-06-10",
    readTime: "5 min read",
    category: "data-analysis",
    tags: ["data-analysis", "statistics", "fundamentals"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/correlation-vs-causation-the-mistake-every-beginner-makes-reading-data-efe8cc6e1fd4?sharedUserId=diiniyare74",
    content: `Correlation means two things move together. Causation means one is making the other happen. One line of Python finds correlation in seconds. Understanding whether it actually means anything takes much longer. Most tutorials skip that second part entirely.

This is the one concept that changed how I read data. Not because it is complicated but because nobody explained it clearly the first time.

What correlation actually is.

When two variables move in the same direction that is correlation. One goes up, the other follows. One drops, the other drops with it. Python gives you a number between minus one and one. Close to one means they move tightly together. Close to zero means they don't. But a strong correlation doesn't tell you why.`,
    highlights: [
      "Correlation is easy to compute — causation is the hard part",
      "A strong correlation never explains why two variables move together",
    ],
  },
  "what-is-a-model": {
    title:
      "What is a model — and why two AIs can give you completely different answers?",
    date: "2026-05-30",
    readTime: "6 min read",
    category: "machine-learning",
    tags: ["ai", "machine-learning", "fundamentals"],
    linkedinUrl:
      "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669",
    source: "medium",
    externalUrl:
      "https://medium.com/@diiniyare74/what-is-a-model-and-why-two-ais-can-give-you-completely-different-answers-2edc1ba3c669?sharedUserId=diiniyare74",
    content: `You open ChatGPT. You ask it something. You get an answer.

Then you open Claude and ask the exact same thing. The answer is different. Not slightly different — sometimes completely different. One is confident. The other is cautious. One gives you five steps. The other gives you a paragraph.

You sit there wondering: which one is right? Is one broken? Are they guessing?

Neither is broken. And this is not random.

The reason they answer differently comes down to one word you've probably heard but never fully understood: Model.

So what is a model, exactly? A model is a system trained on data to recognize patterns and produce outputs. Different data, different training, different behavior — even if the question is identical.`,
    highlights: [
      "A model is shaped by the data and training it went through",
      "Two AIs answer differently because they are literally different models",
    ],
  },

  "what-makes-dataset-useful": {
    title: "What Makes a Dataset Actually Useful?",
    date: "2026-05-12",
    readTime: "4 min read",
    category: "data-analysis",
    tags: ["data-analysis", "data-quality", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `At first, every dataset looks promising. Thousands of rows. Dozens of columns. The file opens cleanly. You think the hard part is over.

Then you try to actually use it.

Some values are missing in places they shouldn't be. Some columns are named in ways nobody outside the original team would understand. Some fields have nothing to do with the question you're trying to answer. You spend more time wrestling with the data than learning from it — and somewhere in that wrestle, a quiet lesson lands.

Just because a dataset exists doesn't mean it's useful.

A useful dataset is clear — its structure, its units, its labels make sense without a Slack message to the person who built it. A useful dataset is relevant — it actually contains the signal your question needs, not just data that's adjacent to it. And a useful dataset is trustworthy — you know where it came from, when it was last updated, and how it was collected.

Tools come later. SQL, Pandas, Power BI — none of them save you if the input is wrong. Good analysis doesn't start with the tool. It starts with good information, and the discipline to walk away from data that can't answer the question you're really asking.`,
    highlights: [
      "Existence is not usefulness — a dataset must earn its keep",
      "Useful data is clear: structure, units, and labels stand on their own",
      "Useful data is relevant: it answers the actual question, not an adjacent one",
      "Useful data is trustworthy: source, timing, and collection method are known",
      "Tools amplify good data — they cannot rescue bad data",
    ],
  },
  "ml-learn-from-mistakes": {
    title: "How Machine Learning Models Learn From Mistakes",
    date: "2026-04-28",
    readTime: "5 min read",
    category: "machine-learning",
    tags: ["machine-learning", "model-training", "fundamentals"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `Machine learning models learn the way people do — by being wrong first.

Early in training, predictions are weak. The model has seen the world for a few thousand examples and its understanding of the patterns is closer to a guess than a judgment. So it predicts, it misses, and then the interesting part begins.

Feedback arrives in the form of a loss — a number that says how wrong the prediction was. The model uses that number to nudge its internal weights, slightly, in a direction that would have produced a better answer. One example wouldn't change much. But this loop runs millions of times, across millions of examples, and the small nudges compound.

Over time, errors decline. Patterns that were noise become signals. The model starts to generalize — handling examples it has never seen with judgments that hold up. What started as a guessing machine becomes a system you can place in front of real decisions.

This is the quiet engine behind every model you trust: predict, fail, measure the failure, correct, repeat. Understanding it changes how you think about machine learning. It stops being magic. It becomes a craft — one where the quality of the feedback loop matters as much as the cleverness of the algorithm.`,
    highlights: [
      "Models start weak — early predictions are closer to guesses",
      "Loss measures how wrong a prediction was, in a single number",
      "Small weight updates compound across millions of iterations",
      "Generalization is the goal: handling examples never seen before",
      "Better feedback loops produce better models, not fancier algorithms",
    ],
  },
  "ml-make-predictions": {
    title: "How Machine Learning Models Make Predictions",
    date: "2026-04-10",
    readTime: "5 min read",
    category: "machine-learning",
    tags: ["machine-learning", "predictions", "explainability"],
    linkedinUrl: "https://www.linkedin.com/in/dinikahie/",
    content: `Why should anyone trust a number a machine learning model produces?

It's a fair question — especially now, when those numbers are quietly driving real decisions inside companies. Who gets the loan. Which email is spam. Which customer is about to churn. If the only thing you can see is the output, the whole thing can feel like a black box.

But predictions aren't guesses. There's a process underneath, and it's more methodical than most people assume.

When you pass an input to a trained model, the model first translates that input into features — numerical representations it can actually reason about. It then compares those features to patterns it learned during training, weighing some signals more heavily than others based on what it has seen work. The output isn't a single answer pulled out of thin air; it's the most likely answer given the evidence, often paired with a confidence score that tells you how sure the model is.

That confidence matters. A prediction at 0.95 confidence and a prediction at 0.52 confidence look identical on the surface, but they should be treated very differently downstream.

Understanding how the prediction was produced is what separates teams that use ML well from teams that just deploy it. The number is the easy part. The reasoning that led to it is where the trust actually lives.`,
    highlights: [
      "Inputs are converted into features the model can reason about",
      "The model weighs evidence against patterns learned during training",
      "Output is the most likely answer given the evidence, not a guess",
      "Confidence scores reveal how sure the model is — treat them seriously",
      "Trust comes from understanding the process, not just the prediction",
    ],
  },
  "tech-trends-2025": {
    title: "Top 5 Emerging Tech Trends of 2025",
    date: "2025-02-15",
    readTime: "4 min read",
    category: "tech",
    tags: ["ai", "technology", "trends", "2025"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_top-5-emerging-tech-trends-of-2025-activity-7335583585871040514-HiK_?utm_source=share&utm_medium=member_desktop",
    content: `The future is developing more quickly than before. These ground-breaking technologies — from synthetic media to agentic AI — aren't just catchphrases. They're fundamentally altering entire industries and daily life.

Agentic AI represents a shift from reactive to proactive AI systems. Unlike traditional AI that responds to prompts, agentic AI can autonomously plan, execute, and adapt to achieve goals — think AI assistants that can actually complete complex tasks without constant human guidance.

Synthetic Media is revolutionizing content creation. AI-generated images, videos, and audio are becoming indistinguishable from human-created content. While this brings incredible creative possibilities, it also requires new approaches to authenticity and trust.

Edge Computing moves processing closer to where data is generated, reducing latency and bandwidth needs. This is essential for IoT devices, autonomous vehicles, and real-time applications where milliseconds matter.`,
    highlights: [
      "Agentic AI — autonomous systems that plan and execute tasks",
      "Synthetic Media — AI-generated content indistinguishable from real",
      "Edge Computing — processing data closer to the source",
      "Quantum Computing advances — breaking new computational barriers",
      "Extended Reality (XR) — merging physical and digital worlds",
    ],
  },
  "ai-vs-ml": {
    title: "AI vs ML — Quick Examples to Understand the Difference",
    date: "2025-02-10",
    readTime: "3 min read",
    category: "tech",
    tags: ["ai", "machine-learning", "beginners"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_whats-the-difference-between-ai-and-ml-activity-7332661785382072320-o10x?utm_source=share&utm_medium=member_desktop",
    content: `Still confused between Artificial Intelligence and Machine Learning? You're not alone.

AI is the big idea. ML is how it learns from data. Let's break it down.

Artificial Intelligence (AI) is the broader concept of machines being able to carry out tasks in a way that we would consider "smart." It encompasses everything from rule-based systems to advanced neural networks.

Machine Learning (ML) is a specific subset of AI that focuses on the ability of machines to receive data and learn for themselves without being explicitly programmed for every scenario.

A practical example: a chess program using pre-programmed rules is AI but not ML. A chess program that improves by playing millions of games and learning from them is ML.

Another one: spam filters that block emails with certain words are AI. Spam filters that learn from your behavior and improve over time are ML.

Understanding this distinction matters because it shapes how you approach problems and choose solutions.`,
    highlights: [
      "AI is the broader concept of machines performing 'smart' tasks",
      "ML is a subset of AI where machines learn from data",
      "Deep Learning is a subset of ML using neural networks",
      "Every ML system is AI, but not every AI system uses ML",
      "Rule-based systems are AI but not ML",
      "ML requires training data to improve",
    ],
  },
  "data-career-tips": {
    title: "7 Underappreciated Data Career Tips",
    date: "2025-03-28",
    readTime: "5 min read",
    category: "career",
    tags: ["career", "data-science", "tips"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_7-data-career-tips-nobody-talks-about-activity-7325470658199543810-kRcC?utm_source=share&utm_medium=member_desktop",
    content: `These aren't motivational quotes — they're practical lessons drawn from real-world experience, mentor advice, and one impactful read: Build a Career in Data Science by Emily Robinson & Jacqueline Nolis.

Technical skills get you in the door, but communication keeps you in the room. The best data scientists explain complex findings to non-technical stakeholders in ways that drive action.

Domain knowledge is your secret weapon. Understanding the business context often matters more than using the fanciest algorithm. A simple model that solves a real problem beats a complex one that doesn't ship.

Your first job doesn't define your career. Use it to learn, build skills, and discover what you actually enjoy. The data field is vast — analytics, engineering, ML, research, product — you might find your home in any of them.

Imposter syndrome is normal. Even senior data scientists feel it. Focus on learning rather than knowing everything, and remember that everyone started somewhere.`,
    highlights: [
      "Technical skills get you in the door — soft skills get you promoted",
      "Communicate insights to non-technical stakeholders",
      "Build a portfolio that shows impact, not just code",
      "Networking is underrated — join communities, attend events",
      "Business understanding matters as much as statistical knowledge",
      "Don't just clean data — tell its story",
      "Continuous learning is non-negotiable in this field",
    ],
    references: [
      {
        title:
          "Build a Career in Data Science by Emily Robinson & Jacqueline Nolis",
        url: "https://www.manning.com/books/build-a-career-in-data-science",
      },
    ],
  },
  "sql-joins": {
    title: "7 Things I Wish I Knew About SQL JOINs",
    date: "2025-03-15",
    readTime: "4 min read",
    category: "tutorials",
    tags: ["sql", "database", "beginners"],
    linkedinUrl:
      "https://www.linkedin.com/posts/diinikahiye_7-things-i-wish-i-knew-about-sql-joins-activity-7319615813366263809-VN07?utm_source=share&utm_medium=member_desktop",
    content: `"I thought I understood SQL… until I met JOINs." This used to be me.

If you're starting with SQL, JOINs can be confusing — and that's perfectly normal.

Stop using SELECT * — always specify the columns you need. It improves performance and makes your queries clearer.

Understand the JOIN types visually: INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from the left table plus matches. RIGHT JOIN is the opposite. FULL JOIN returns everything.

Use meaningful table aliases — instead of cryptic single letters, use descriptive short names that make your query readable.

Think in relationships — before writing a JOIN, ask yourself: "How are these tables related?" Understanding the relationship makes the JOIN obvious.

Watch out for NULL values — JOINs on columns with NULLs can produce unexpected results. NULL never equals NULL in a JOIN condition.

Start simple, then optimize — get your query working first, then worry about performance.`,
    highlights: [
      "Avoid SELECT * — always specify the columns you need",
      "Understand INNER, LEFT, RIGHT, and FULL JOINs visually",
      "Always consider NULL values when joining tables",
      "Use aliases to make queries more readable",
      "Think about performance — JOINs can be expensive on large tables",
      "Practice with real datasets to build muscle memory",
      "Master ON vs WHERE clause placement for correct results",
    ],
  },
};

export { list, detail };
