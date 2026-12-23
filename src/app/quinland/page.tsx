import { DocPage, docMetadata } from "@/components/doc-page";

export const metadata = docMetadata("quinland", "index");

export default function Page() {
  return <DocPage section="quinland" slug="index" />;
}
