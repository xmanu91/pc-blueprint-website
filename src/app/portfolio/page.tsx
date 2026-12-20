import { redirect } from "next/navigation";
import { portfolio } from "../data/portfolio";

export default async function PortfolioIndex({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const id = params.id;
  const project = typeof id === "string"
    ? portfolio.find((item) => String(item.number) === id)
    : portfolio[0];

  if (!project) redirect(`/portfolio/${portfolio[0].slug}`);

  const transition = params.transition === "1" ? "?transition=1" : "";
  redirect(`/portfolio/${project.slug}${transition}`);
}
