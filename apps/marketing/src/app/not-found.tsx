import type { Metadata } from "next";

import { Placeholder } from "@/components/Placeholder";
import { PLACEHOLDER } from "@/content/additions";

export const metadata: Metadata = { title: PLACEHOLDER.notFound.heading };

export default function NotFound() {
  return <Placeholder heading={PLACEHOLDER.notFound.heading} body={PLACEHOLDER.notFound.body} back={PLACEHOLDER.notFound.back} />;
}
