import { DOC_INDEX, type DocMeta } from "./docs-index.gen";

export type { DocMeta };
export const docsIn = (section: string) => DOC_INDEX.filter((d) => d.section === section);
export const LESSONS = docsIn("learn").filter((d) => d.level);
export const QUINLAND = docsIn("quinland");
export const REFERENCE = docsIn("reference");
