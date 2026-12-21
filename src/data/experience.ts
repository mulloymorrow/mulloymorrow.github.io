// Experience and education, shared by the home page tracklist and the timeline.
// Experience data - could be moved to content collections for easier editing
export const experiences: any[] = [
  {
    company: "Trellis Health",
    rigor: "A HIPAA-compliant agentic health assistant, a five-layer generative AI safety stack and Thompson Sampling personalization.",
    human: "It books appointments, sets reminders and builds care cards for the whole family, and keeps their data in-house.",
    companyUrl: "https://www.jointrellishealth.com/",
    role: "Founding CTO",
    period: "August 2026 - Present",
    summary: "Trellis is a 2.5-person team where I own tech and engineering decisions and share product decisions with the CEO. We build a maternal and family health platform: consumer app, health system platform, and lab ordering system.",
    highlights: [
      "Built a multi-agent development system in which persona agents with distinct contexts move work through shared engineering, legal, and visual QA registries, from design to production.",
      "Architecting a HIPAA-compliant agentic health assistant that books appointments, sets reminders, and builds care cards for the whole family, with role-based access for parents, co-guardians, and teens.",
      "Designing a five-layer generative AI safety stack and a Bayesian Thompson Sampling personalization policy.",
      "Built first-party marketing, analytics, and personalization platforms, keeping user data in-house."
    ],
    technologies: ["Multi-Agent LLMs", "HIPAA", "Generative AI Safety", "Thompson Sampling", "Personalization"],
    isCurrent: true,
    logo: "/logos/trellis-dark.svg",
    pinnedLink: { label: "Case Study", url: "/work/trellis-longitudinal-home/", icon: "document", external: false }
  },
  {
    company: "Nalya.ai",
    rigor: "A dual-signal compatibility model, plus Lumi, an agent that turns a text into a booked game.",
    human: "It helps people find their people and actually show up together.",
    companyUrl: "https://nalya.ai",
    role: "Founder & AI Architect",
    period: "April 2025 - August 2026",
    location: "Miami, FL",
    summary: `There's a quiet gap between two categories of apps. The **know-yourself tools** — Headspace, Hinge, BetterHelp — help you understand who you are. The **activity marketplaces** — Playtomic, PlayByPoint, Resy, OpenTable — help you book a court or a table. Neither helps you **find your people** and actually **show up together**.

A Sunday evening, an empty week ahead, a **padel** court two taps away and no one to play with — that's the gap. **Nalya flips it.** By default, you wake up Monday with three **padel matches** already on your calendar, matched to your **level**, your **schedule**, and your **vibe**. Your only job is to opt out if something comes up, and we find a replacement so the other three still play.

When showing up is the easy thing, a **rhythm** forms. When the rhythm forms, the **community** grows, the courts fill, and the **loneliness number** starts moving the other way. The know-yourself layer and the activity layer finally talk to each other.

I've spent **15+ years** at **Spotify**, **Compass**, and **OfferUp** building **recommendation systems** on the activity side of that gap. I'm starting with the padel crew I play with in **Miami** because it's where I can feel the loop close every week. The **Surgeon General** equates loneliness to **15 cigarettes a day**; **racket sports** in community add nearly a **decade of life back**. I love building big ideas that do that math — **longer lives, vibrant communities**.

Inside the deck: the thesis, the product, what we've learned in beta, and the path forward. Request access below — I review every one personally and reply within 24 hours.`,
    summaryCollapsedParagraphs: 3,
    signatureLink: { text: "Nalya.ai", url: "https://nalya.ai" },
    lumiIntro: "Two surfaces, one loop: Discover finds your people; Lumi makes the match happen.",
    highlights: [],
    pinnedLink: { label: "Request the Investor Deck", url: "https://nalya.ai/invest/request", icon: "document" },
    phases: [
      {
        title: "Vibe-Based Recommendation Engine",
        description: "Built a dual-signal compatibility model for 1:1 and group activity matching. Inner Compass measures interpretive convergence — how similarly two people construct meaning from ambiguous situations — and Seeker Type captures motivational alignment, producing 42 unique Vibe combinations. Squad formation extends this to groups, blending pairwise compatibility, skill calibration, and availability overlap.",
        achievements: [
          "Compatibility model grounded in shared-reality research (Rossignac-Milon 2023) — interpretive convergence predicts attraction more reliably than any trait-based questionnaire",
          "Scenario-driven profiling (Quick Reads) measures how users interpret ambiguous situations rather than self-reported traits, producing implicit signals that diverge meaningfully from stated preferences",
          "Squad formation engine scores chemistry, level fit, pairwise embedding similarity via Vertex AI Vector Search, and Google Calendar overlap to auto-book 4-player padel groups",
          "Vibe Garden discovery surface ranked by values alignment and interpretive convergence — not follower count or engagement, optimizing for actual mutual fit"
        ],
        links: [
          { label: "How You See the World", url: "https://nalya.ai/blog/how-you-see-the-world", external: true },
          { label: "Find Your People", url: "https://nalya.ai/blog/find-your-people", external: true }
        ]
      },
      {
        title: "Real-Time Environmental Suitability Engine",
        description: "Weather and environmental conditions are first-class scheduling inputs. For weather-dependent activities, the engine folds live weather, UV index, wind speed, precipitation probability, and surface conditions into every scheduling decision — proposing sessions only in suitable windows and surfacing indoor alternatives automatically when conditions fall outside acceptable thresholds.",
        achievements: [
          "Real-time weather and environmental data integration gates outdoor activity proposals on suitability, not just availability",
          "Automatic indoor venue fallback triggered when outdoor conditions breach comfort or safety thresholds",
          "Context-aware notifications explain why a session moved or surface upcoming ideal windows — reducing cancellation friction",
          "Longevity-informed activity recommendations: socially embedded, interval-format activities (racket sports, running) prioritized based on cardiovascular health research"
        ],
        links: [
          { label: "Play Padel, Live Longer", url: "https://nalya.ai/blog/padel-social-happenings", external: true },
          { label: "Beyond Chronological Age", url: "https://nalya.ai/blog/beyond-chronological-age", external: true }
        ]
      },
      {
        title: "Reflection Rewards — Unlocking Premium AI Through Engagement",
        description: "Engagement depth progressively unlocks richer AI capabilities, creating a virtuous cycle: reflection and activity participation produce a richer self-knowledge profile, which powers higher-quality matches and deeper connections, which motivates more reflection. The default is privacy-first — the AI surrogate requires an explicit Memory Review gate before going public, giving users full control over what it can say.",
        achievements: [
          "Progressive UX unlocks tied to reflection depth — scenario completions, values assessments, and activity participation gate premium AI features including the AI surrogate and Mutual Must-Meets",
          "AI surrogate powered by accumulated self-knowledge with a privacy-first Memory Review gate: a daily Privacy AI red-teams memories for sensitivity, surfacing flags for user review before the surrogate becomes publicly shareable",
          "Decision journal pattern recognition surfaces recurring relationship cycles the user can't see from inside them — behavioral change through awareness, not willpower",
          "Oura Ring cardiovascular age integration connects health investment to social profile, making longevity a shared, opt-in social signal rather than a private metric"
        ],
        links: [
          { label: "Your AI, Your Rules", url: "https://nalya.ai/blog/ai-memory-review", external: true },
          { label: "Real-World Value", url: "https://nalya.ai/blog/real-world-value", external: true },
          { label: "Habit Formation", url: "https://nalya.ai/blog/recurring-padel-habits", external: true }
        ]
      }
    ],
    technologies: ["Python", "LLMs", "RAG", "Vector Databases", "Agentic AI", "Embeddings", "React Native", "Firebase", "Voice Pipeline", "Messaging Infra", "Weather APIs", "Oura API", "Cloud Run", "Firestore", "Pub/Sub", "Cloud Infrastructure"],
    isCurrent: false,
    logo: "/logos/stealth-ai.png",
    showLumiDemo: true,
    links: [
      { label: "Vision", url: "https://nalya.ai/vision", icon: "vision" },
      { label: "Blog", url: "https://nalya.ai/blog", icon: "blog" },
      { label: "Message Lumi", url: "https://nalya.ai/for/padel?lumi=from-mulloy-morrow", icon: "lumi" }
    ]
  },
  {
    company: "Legal-Tech Joint Venture",
    rigor: "Production agentic LLM/RAG systems over legal, environmental and medical records, built to HIPAA/HITECH.",
    human: "It accelerated $24M in settlements for veterans in 6 months.",
    role: "Technical Co-founder & AI/Systems Lead",
    period: "2024",
    location: "Remote",
    summary: "Set technical direction for production agentic LLM/RAG systems analyzing legal, environmental, and medical documents for veterans' claims (AWS Bedrock, knowledge graphs, HIPAA/HITECH). Accelerated $24M in settlements in 6 months; grew the team from 1 to 15, raised $6M, and reached an $80M valuation.",
    highlights: [
      "Set technical direction for production agentic LLM/RAG systems analyzing legal, environmental, and medical documents for veterans' claims (AWS Bedrock, knowledge graphs, HIPAA/HITECH)",
      "Accelerated $24M in settlements in 6 months; grew the team from 1 to 15, raised $6M, and reached an $80M valuation"
    ],
    technologies: ["Python", "LLMs", "Vector DBs", "RAG", "Agentic-AI", "Document AI", "Cloud Infrastructure"],
    isCurrent: false,
    logo: "/logos/legal-tech-ai.svg"
  },
  {
    company: "Spotify",
    rigor: "Two-tower, wide-and-deep and transformer recommenders for the feed where 95% of listening begins, across 600M+ users.",
    human: "It helped listeners find music, podcasts and audiobooks they love: a 26% boost in discovery.",
    companyUrl: "https://spotify.com",
    role: "Group Manager / ML Personalization Lead",
    period: "February 2020 - February 2024",
    location: "New York, NY",
    summary: "Led the 25+ person Home org owning the recommendation systems where 95% of consumption begins for 600M+ MAU; hired and mentored engineers and managers. Rebuilt the main-feed recommender for video, podcasts, and audiobooks with two-tower, wide-and-deep, and transformer models. Drove a $10M/month lift in user margins, a 26% boost in discovery, and a $4M/year cost cut; featured by CEO Daniel Ek at Stream On 2023. Created the User-LTV metric, adopted company-wide as the north star for long-term causal impact (Investor Day 2022), and built the experimentation frameworks used to ship ranking changes safely.",
    highlights: [],
    phases: [
      {
        title: "Prototyping User-LTV & Securing Executive Buy-In",
        role: "Senior ML Engineer",
        period: "2020 - 2021",
        description: "Identified a critical gap in how Spotify measured long-term user value. Developed and validated the foundational User-LTV (Lifetime Value) model as an individual contributor, demonstrating its potential to transform decision-making across the company.",
        achievements: [
          "Designed and prototyped the User-LTV framework to predict long-term user contribution under uncertainty",
          "Built initial models balancing predictive accuracy, interpretability, and operational stability",
          "Presented findings to senior leadership and secured executive sponsorship to scale the initiative",
          "Validated methodology through early experiments proving causal impact measurement"
        ]
      },
      {
        title: "Scaling User-LTV Across Spotify",
        role: "Engineering Manager, User-LTV Team",
        period: "2021 - 2022",
        description: "Transitioned to engineering management to scale User-LTV from prototype to Spotify's north star metric. Built and led a cross-disciplinary team spanning ML engineering, data science, and backend to productionize and drive company-wide adoption.",
        achievements: [
          "Grew and led cross-functional team of ML engineers, data scientists, and backend engineers",
          "Scaled User-LTV to production-grade infrastructure serving company-wide decisioning",
          "Drove adoption across Product, Finance, and Growth as the primary metric for long-term value",
          "Featured at Investor Day 2022 by Head of ML Tony Jebara as a key company capability",
          "Shifted organizational decision-making from short-term engagement to long-horizon value"
        ],
        link: {
          label: "Watch: Tony Jebara at Investor Day 2022",
          url: "https://youtu.be/NlSD0uFALbI?si=KFIE8Nm7xwwCmcOI&t=181"
        }
      },
      {
        title: "Reimagining the Home Feed Experience",
        role: "Group Lead, Home Construction",
        period: "2022 - 2024",
        description: "Promoted to lead the Home Construction organization (25+ engineers), responsible for research, experimentation, and productionization of the main-feed recommendation system. Drove innovation to deliver new value to end users through personalized discovery of emerging content formats.",
        achievements: [
          "$10M/month increase in user margins through ranking optimization",
          "26% boost in discovery of new content (podcasts, audiobooks, video)",
          "$4M/year reduction in operating costs via infrastructure modernization",
          "Featured at Stream On 2023 by CEO Daniel Ek and CPO Gustav Söderström",
          "Architected technical overhaul using two-tower models, wide-and-deep, and transformer architectures",
          "Built experimentation frameworks for safe, high-impact ranking changes at scale",
          "Hired, mentored, and developed ML engineers and managers across 3 teams"
        ],
        links: [
          {
            label: "Watch: Daniel Ek at Stream On 2023",
            url: "https://youtu.be/FCN-VP5z2vY?si=IOfxHALzjnR5rm2i&t=594"
          },
          {
            label: "Read: Case Study",
            url: "/work/spotify-presentation/",
            icon: "document",
            external: false
          }
        ]
      }
    ],
    technologies: ["Python", "TensorFlow", "GCP", "Scala", "Transformers", "Two-Tower Models", "Wide-and-Deep", "Apache Beam", "BigQuery", "Kubernetes"],
    isCurrent: false,
    logo: "/logos/spotify.png",
    pinnedLink: { label: "Case Study", url: "/work/spotify-presentation/", icon: "document", external: false }
  },
  {
    company: "Compass Real Estate",
    rigor: "Founded two of the company's AI teams, built the early ML platform, and shipped search ranking gains.",
    human: "It helped people searching for a home find the right listings faster.",
    companyUrl: "https://compass.com",
    role: "Staff ML Engineer / Founding MLE",
    period: "January 2019 - January 2020",
    location: "New York, NY",
    summary: "Founded two of the company's AI teams, built the early ML platform, and shipped search ranking gains in MRR and CTR.",
    highlights: [
      "Founded two of the company's AI teams",
      "Built the early ML platform",
      "Shipped search ranking gains in MRR and CTR"
    ],
    technologies: ["Python", "Scikit-learn", "PostgreSQL", "Geospatial ML"],
    isCurrent: false,
    logo: "/logos/compass.png"
  },
  {
    company: "OfferUp",
    rigor: "Founded the data and ML teams and shipped 100+ ML products across ranking, NLP, vision and fraud detection.",
    human: "It made buying and selling with neighbors safer and easier as GMV grew to $64B.",
    companyUrl: "https://offerup.com",
    role: "Founding ML Engineer / ML Lead",
    period: "July 2015 - August 2018",
    location: "Seattle, WA",
    summary: "Founded the Data Engineering (9) and ML (7) teams; shipped 100+ ML products across personalization, ranking, NLP, vision, and fraud detection; helped grow GMV to $64B.",
    highlights: [
      "Founded the Data Engineering (9) and ML (7) teams from scratch",
      "Shipped 100+ ML products across personalization, ranking, NLP, vision, and fraud detection",
      "Helped grow Gross Market Value to $64B"
    ],
    technologies: ["Python", "TensorFlow", "AWS", "Spark", "Elasticsearch", "PostgreSQL", "NLP", "Computer Vision"],
    isCurrent: false,
    logo: "/logos/offerup.svg"
  },
  {
    company: "Porch Group",
    rigor: "Unsupervised models of how service professionals work, used to optimize matching.",
    human: "It connected homeowners with local electricians, plumbers and contractors who actually serve their area.",
    companyUrl: "https://porch.com",
    role: "Senior Data Scientist / ML Engineer",
    period: "September 2013 - August 2015",
    location: "Seattle, WA",
    summary: "Built ML systems for the leading home services marketplace connecting homeowners with local service professionals—electricians, plumbers, contractors, and more. Developed unsupervised learning models to understand service professional behavior and optimize matching.",
    highlights: [
      "Designed unsupervised learning models to infer service areas from sparse job location data and CBSA boundaries",
      "Applied collaborative filtering techniques to leverage colleague behavior patterns for cold-start professionals",
      "Built customer matching and lead scoring systems to optimize homeowner-to-professional connections",
      "Created data pipelines for homeowner insights and service professional analytics"
    ],
    technologies: ["Python", "Scikit-learn", "AWS", "PostgreSQL", "Unsupervised Learning", "Collaborative Filtering", "Geospatial ML", "Data Pipelines"],
    isCurrent: false,
    logo: "/logos/porch.png"
  },
  {
    company: "Opera Solutions",
    rigor: "Production ML for healthcare fraud detection, built before modern frameworks existed.",
    human: "It protected public healthcare dollars so they reach patients.",
    role: "Senior Machine Learning Specialist",
    period: "January 2012 - September 2013",
    summary: "Earlier experience as a Senior Machine Learning Specialist, before Porch, OfferUp, and later consumer and health work.",
    highlights: [],
    technologies: [],
    isCurrent: false,
    logo: "/logos/opera-solutions.png"
  },
  {
    company: "UC San Diego",
    companyUrl: "https://jacobsschool.ucsd.edu/",
    role: "M.S. Intelligent Systems, Robotics & Control",
    period: "",
    location: "",
    summary: "Graduate research in Computer Vision under Prof. Nuno Vasconcelos. Thesis focused on Generative AI, video segmentation, and person-count regression.",
    highlights: [
      "Thesis: Computer Vision for Crowd Analysis",
      "Research in Generative AI, video segmentation, and person-count regression",
      "Published: 'Analysis of Crowded Scenes using Holistic Properties' - IEEE PETS 2009",
      "Published: 'Automated Crowd Counting System Upon A Distributed Camera Network' - ProQuest 2012",
      "McNair Scholar"
    ],
    technologies: ["MATLAB", "C++", "Computer Vision", "Machine Learning", "Statistical Modeling", "Generative AI"],
    links: [
      { label: "Read Thesis", url: "https://escholarship.org/uc/item/2kd829gf" }
    ],
    isCurrent: false,
    logo: "/logos/ucsd.svg"
  },
  {
    company: "UC San Diego",
    companyUrl: "https://jacobsschool.ucsd.edu/",
    role: "B.S. Engineering Physics & B.A. Visual Arts, Media",
    period: "",
    location: "",
    summary: "Electrical Engineering and Physics interdisciplinary program combined with creative visual arts and media production.",
    highlights: [
      "Engineering Physics: Electrical Engineering and Physics interdisciplinary program",
      "Applied mathematics, quantum mechanics, and electromagnetism",
      "Visual Arts, Media: Digital media production, interactive design, and creative technology",
      "Interdisciplinary foundation bridging technical and creative disciplines"
    ],
    technologies: ["Physics", "Electrical Engineering", "Mathematics", "Digital Media", "Creative Technology"],
    isCurrent: false,
    logo: "/logos/ucsd.svg"
  }
];
