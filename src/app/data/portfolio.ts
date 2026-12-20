import portfolioJson from "./portfolio.json";

export type PortfolioProject = {
  slug: string;
  number: number;
  image: string;
  imageAlt: string;
  title: string;
  formula: string;
  projectTitle: string;
  description: string;
  solutionTitle: string;
  steps: { title: string; description: string }[];
  configurationTitle: string;
  components: { name: string; value: string }[];
};

export const portfolio: PortfolioProject[] = portfolioJson;

export function getPortfolioProject(slug: string) {
  return portfolio.find((project) => project.slug === slug);
}
