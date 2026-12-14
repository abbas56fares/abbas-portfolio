export type Project = {
  slug: string; number: string; title: string; category: string; year: string;
  description: string; stack: string[]; monogram: string; gradient: string;
  status: string; overview: string; challenge: string; approach: string;
};

export const projects: Project[] = [
  {
    slug: "medfinder", number: "01", title: "medFinder", category: "Healthcare platform", year: "2026",
    description: "A pharmacy discovery concept helping people check medicine availability across participating pharmacies.",
    stack: ["Laravel", "PHP", "MySQL", "REST API"], monogram: "MF",
    gradient: "linear-gradient(135deg,#d7e8de 0%,#759b88 48%,#253e37 100%)",
    status: "Internship MVP",
    overview: "A focused MVP exploring how patients and family members can reduce the effort involved in finding medicines.",
    challenge: "Medicine availability can be difficult to confirm, especially when a product is not consistently stocked.",
    approach: "The concept connects pharmacy participation with a searchable experience and a clear availability response workflow."
  },
  {
    slug: "baladipick", number: "02", title: "BaladiPick", category: "Web application", year: "2026",
    description: "A deployed Laravel application and a practical exercise in taking a web product into production.",
    stack: ["Laravel", "PHP", "Blade", "Laravel Cloud"], monogram: "BP",
    gradient: "linear-gradient(135deg,#f0d9bd 0%,#bd8458 50%,#543b31 100%)",
    status: "Deployed demo",
    overview: "A web application built with Laravel and deployed to a managed cloud environment.",
    challenge: "Moving from local development to production requires attention to configuration, runtime behavior and operational safety.",
    approach: "The project provided hands-on experience with production configuration, deployment and reviewing application behavior."
  },
  {
    slug: "fakih-cafe", number: "03", title: "Fakih Cafe", category: "Commerce experience", year: "2026",
    description: "A visual café website concept with a carefully presented menu and a WhatsApp-oriented ordering flow.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"], monogram: "FC",
    gradient: "linear-gradient(135deg,#e8c9a5 0%,#a96e4e 52%,#382720 100%)",
    status: "Design concept",
    overview: "A hospitality website concept for presenting a neighborhood café and its drinks in a polished digital format.",
    challenge: "The experience needs to make browsing a menu feel simple while giving visitors a clear next step to order.",
    approach: "A product-led layout combines editorial storytelling, menu cards and a direct messaging order path."
  },
  {
    slug: "ai-automation", number: "04", title: "AI & Automation Lab", category: "Experiments", year: "2026",
    description: "Explorations in practical AI assistants, workflow automation and integrations for everyday business processes.",
    stack: ["Python", "FastAPI", "Ollama", "n8n"], monogram: "AI",
    gradient: "linear-gradient(135deg,#d9d7f1 0%,#8882bd 50%,#37334e 100%)",
    status: "Ongoing exploration",
    overview: "A collection of experiments focused on connecting language models with useful application workflows.",
    challenge: "AI features need to solve a defined problem and fit into a dependable software system.",
    approach: "Experiments explore API-based services, workflow automation and human review for important actions."
  }
];
