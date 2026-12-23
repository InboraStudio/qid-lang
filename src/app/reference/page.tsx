import { DocPage, docMetadata } from "@/components/doc-page";

export const metadata = docMetadata("reference", "index");

export default function Page() {
  return <DocPage section="reference" slug="index" />;
}
