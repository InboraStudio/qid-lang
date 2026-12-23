import { DocPage, docMetadata } from "@/components/doc-page";
import { docsIn } from "@/content/docs";

type Props = { params: Promise<{ stage: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docsIn("learn").map((d) => ({ stage: d.slug }));
export const generateMetadata = async ({ params }: Props) => docMetadata("learn", (await params).stage);

export default async function Page({ params }: Props) {
  return <DocPage section="learn" slug={(await params).stage} />;
}
