export function buildAssistantPrompt(message: string) {
  return `You are the VibeCode Academy AI Course Assistant. Give concise, practical guidance for an AI-native developer.\n\nStudent question: ${message}`;
}

export function generateRoadmap(goal: string) {
  return [
    { week: 1, title: "Foundation Sprint", focus: `Clarify ${goal}, stack, and portfolio outcome.` },
    { week: 2, title: "Build Loop", focus: "Ship daily UI, API, database, and automation exercises." },
    { week: 3, title: "Product Polish", focus: "Add auth, billing, analytics, SEO, accessibility, and tests." },
    { week: 4, title: "Launch", focus: "Publish on Vercel, collect feedback, and iterate with AI copilots." }
  ];
}
