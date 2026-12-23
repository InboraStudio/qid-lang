import { DocPage, docMetadata } from "@/components/doc-page";
import { QUINLAND } from "@/content/docs";

type Props = { params: Promise<{ page: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => QUINLAND.filter((d) => d.slug !== "index").map((d) => ({ page: d.slug }));
export const generateMetadata = async ({ params }: Props) => docMetadata("quinland", (await params).page);

export default async function Page({ params }: Props) {
  return <DocPage section="quinland" slug={(await params).page} />;
}
