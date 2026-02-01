export type Post = {
  slug: string;
  title: string;
  week: string;
  excerpt: string;
  guidingQuestion: string;
  sections: { heading: string; points: string[] }[];
  reflectionPrompts: string[];
  // Put only sources you actually used for this post:
  citations: { id: string; full: string }[];
};

export const posts: Post[] = [
  {
    slug: "what-is-digital-storytelling",
    title: "What is Digital Storytelling?",
    week: "Week 1 • Foundations",
    excerpt:
      "A baseline definition of digital storytelling and what changes when narrative becomes interactive, networked, and multimodal.",
    guidingQuestion: "What changes when storytelling moves from linear media to digital platforms?",
    sections: [
      {
        heading: "Key ideas to define in your own words",
        points: ["Story vs narrative vs medium", "Digital affordances (links, interactivity, multimodality)", "Audience participation"],
      },
      {
        heading: "Artefact mini-analysis (pick one real example)",
        points: ["Describe it: what is it and who is it for?", "What is digitally-native about it?", "One narrative choice + one interaction choice"],
      },
    ],
    reflectionPrompts: [
      "Where does your example feel stronger than a traditional story, and where does it feel weaker?",
      "What does your example suggest about how audiences create meaning digitally?",
    ],
    citations: [],
  },
  {
    slug: "understanding-narrative",
    title: "Understanding Narrative: Can Stories Be Analysed?",
    week: "Week 2 • Narrative theory",
    excerpt:
      "Apply narrative concepts to a digital artefact and test where classic models explain — or fail to explain — the experience.",
    guidingQuestion: "Which narrative elements remain stable across media, and which transform digitally?",
    sections: [
      { heading: "Narrative elements to apply", points: ["Plot vs story", "Sequence and causality", "Character functions / roles"] },
      { heading: "Your example", points: ["Choose one: game questline, podcast episode, interactive news piece", "Identify beginning / middle / end (even if non-linear)"] },
      { heading: "Tension", points: ["Where does theory fit well?", "Where does digital interaction break the model?"] },
    ],
    reflectionPrompts: [
      "What did analysis reveal that casual viewing/reading would miss?",
      "If you changed the interface, would the story feel different?",
    ],
    citations: [],
  },
  {
    slug: "transmedia-and-digital-reading",
    title: "Digital Reading & Transmedia Storytelling",
    week: "Week 4 • Transmedia",
    excerpt:
      "How reading changes on screens, and how storyworlds expand across platforms with audience participation.",
    guidingQuestion: "How do platforms and fragments reshape attention and narrative coherence?",
    sections: [
      { heading: "Digital reading observations", points: ["Skimming, scanning, hyperlinking", "Fragmentation vs immersion", "Interface as part of meaning"] },
      { heading: "Transmedia map", points: ["Identify platforms involved", "What each platform adds", "What participation looks like"] },
    ],
    reflectionPrompts: ["Does transmedia deepen story—or dilute it? Why?", "What’s gained when story becomes a network?"],
    citations: [],
  },
  {
    slug: "interactive-narrative",
    title: "Interactive Narrative: Agency & Structure",
    week: "Week 5 • Interactive narrative",
    excerpt:
      "How choice, agency, and system rules change narrative control—and what that does to immersion.",
    guidingQuestion: "When users choose, what happens to plot, pace, and meaning?",
    sections: [
      { heading: "Core idea", points: ["Agency vs authorial control", "Choices that matter vs cosmetic choices", "Replayability and branching cost"] },
      { heading: "Example analysis", points: ["Identify the choice points", "What do choices change: outcome, perspective, information, tone?", "What remains fixed?"] },
    ],
    reflectionPrompts: ["Is interactivity always better for storytelling?", "What trade-off appears between freedom and coherence?"],
    citations: [],
  },
  {
    slug: "games-as-storytelling",
    title: "Games as Narrative Forms",
    week: "Week 6 • Games",
    excerpt:
      "Are games stories or systems? Explore narrative through rules, goals, and play—plus the narratology vs ludology tension.",
    guidingQuestion: "Can a game tell a story primarily through mechanics rather than plot?",
    sections: [
      { heading: "Argument to test", points: ["Narrative as scripted story vs emergent story", "Mechanics as meaning", "Player role in producing narrative"] },
      { heading: "Example analysis", points: ["Pick one game", "What does the player do repeatedly?", "What story does that action imply?"] },
    ],
    reflectionPrompts: ["What does your chosen game express that a film cannot?", "Where does ‘story’ exist during play?"],
    citations: [],
  },
  {
    slug: "sound-as-story",
    title: "Digital Storytelling Through Sound",
    week: "Week 7 • Sound",
    excerpt:
      "How audio builds intimacy, tension, and narrative pacing—and why podcasting suits investigative storytelling.",
    guidingQuestion: "What can sound do to attention and emotion that text can’t?",
    sections: [
      { heading: "Audio affordances", points: ["Voice and proximity", "Sound design as narrative cue", "Pacing through editing"] },
      { heading: "Example analysis", points: ["Pick one podcast episode", "Identify 3 moments where sound changes meaning", "How is trust constructed?"] },
    ],
    reflectionPrompts: ["Does audio feel more ‘immersive’ than visual media? Why?", "How does audio guide imagination differently?"],
    citations: [],
  },
];