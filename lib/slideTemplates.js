export const slideTemplates = {
  cover: () => ({
    id: Date.now(),
    type: "cover",
    data: {
      startupName: "Startup Name",
      slogan: "Slogan",
      logo: null,
      logoSize: 120,
      logoSpacing: 20,
      titleSpacing: 12,
    },
  }),

  problem: () => createContentSlide("problem", "Problem", "Founders waste too much time building pitch decks"),
  solution: () => createContentSlide("solution", "Solution", "A simple, scalable way to eliminate that pain"),
  "market-validation": () => createContentSlide("market-validation", "Market Validation", "Real users, real traction, real demand"),
  "market-size": () => createContentSlide("market-size", "Market Size", "A massive and growing opportunity"),
  "business-model": () => createContentSlide("business-model", "Business Model", "We make money clearly, repeatedly, and profitably"),
  adoption: () => createContentSlide("adoption", "Adoption Strategy", "Fast user acquisition with built-in growth loops"),
  competition: () => createContentSlide("competition", "Competition", "A crowded market—but no clear winner"),
  advantages: () => createContentSlide("advantages", "Competitive Advantages", "Hard to copy, easy to love"),
  team: () => createContentSlide("team", "Team", "The right people to win this market"),
  testimonials: () => createContentSlide("testimonials", "Users Testimonials", "Users say it better than we ever could"),
  financial: () => createContentSlide("financial", "Financial", "Strong growth today, even stronger upside tomorrow"),
  custom: () => createContentSlide("custom", "Custom Slide", "Add your own content here"),
};

const createContentSlide = (type, label, headline) => ({
  id: Date.now(),
  type, // 'problem', 'solution', etc.
  data: {
    label,
    headline,
    points: ["Point 1", "Point 2", "Point 3"],
  },
});
