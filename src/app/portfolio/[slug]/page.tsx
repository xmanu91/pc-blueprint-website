import Image from "next/image";
import { notFound } from "next/navigation";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { PortfolioTransitionCleanup } from "../../components/PortfolioTransitionCleanup";
import { getPortfolioProject, portfolio } from "../../data/portfolio";
import {
  configContainer,
  configDescription,
  configDescriptionTitle,
  configLine,
  configLineTitle,
  configLineValue,
  configTitle,
  formulaTag,
  imageBackground,
  portfolioContainer,
  portfolioElementEnter,
  portfolioElementEnterDelay1,
  portfolioElementEnterDelay2,
  portfolioElementEnterDelay3,
  portfolioElementEnterDelay4,
  portfolioElementEnterDelay5,
  portfolioElementEnterDelay6,
  portfolioReveal,
  projectInfo,
  projectDescription,
  projectSubtitle,
  projectTitle,
  stepBox,
  stepCount,
  stepDescription,
  stepsContainer,
  stepTitle,
} from "../../styles/portfolio.css";

export function generateStaticParams() {
  return portfolio.map(({ slug }) => ({ slug }));
}

export default async function PortfolioProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const project = getPortfolioProject(slug);
  if (!project) notFound();

  const isTransitioning = query.transition === "1";
  const enter = (className: string, delay?: string) =>
    isTransitioning ? `${className} ${portfolioElementEnter}${delay ? ` ${delay}` : ""}` : className;

  return (
    <div
      className={isTransitioning ? portfolioReveal : undefined}
      data-portfolio-transition={isTransitioning ? "true" : undefined}
    >
      {isTransitioning && <PortfolioTransitionCleanup />}
      <Header />
      <section className={portfolioContainer}>
        <div className={enter(imageBackground)}>
          <Image src={project.image} alt={project.imageAlt} width={290} height={300} loading="eager" />
        </div>
        <div className={projectInfo}>
          <h1 className={enter(projectTitle, portfolioElementEnterDelay1)}>{project.title}</h1>
          <div className={enter(formulaTag, portfolioElementEnterDelay2)}>{project.formula}</div>
          <div className={enter(projectDescription, portfolioElementEnterDelay3)}>
            <h2 className={projectSubtitle}>{project.projectTitle}</h2>
            <p>{project.description}</p>
          </div>
        </div>
      </section>
      <section className={configContainer}>
        <div className={stepsContainer}>
          <h2 className={enter(configTitle, portfolioElementEnterDelay3)}>{project.solutionTitle}</h2>
          {project.steps.map((step, index) => {
            const delays = [
              portfolioElementEnterDelay4,
              portfolioElementEnterDelay5,
              portfolioElementEnterDelay6,
            ];
            return (
              <div className={enter(stepBox, delays[index])} key={`${step.title}-${index}`}>
                <span className={stepCount}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className={stepTitle}>{step.title}</h3>
                  <p className={stepDescription}>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className={enter(configDescription, portfolioElementEnterDelay4)}>
          <h2 className={configDescriptionTitle}>{project.configurationTitle}</h2>
          <div>
            {project.components.map((component) => (
              <div className={configLine} key={component.name}>
                <p className={configLineTitle}>{component.name}</p>
                <p className={configLineValue}>{component.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
