import { DocPage, docMetadata } from "@/components/doc-page";
import { REFERENCE } from "@/content/docs";

type Props = { params: Promise<{ section: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => REFERENCE.filter((d) => d.slug !== "index").map((d) => ({ section: d.slug }));
export const generateMetadata = async ({ params }: Props) => docMetadata("reference", (await params).section);

export default async function Page({ params }: Props) {
  return <DocPage section="reference" slug={(await params).section} />;
}
