import type { Metadata } from "next";

import { Placeholder } from "@/components/Placeholder";
import { META, PLACEHOLDER } from "@/content/additions";

export const metadata: Metadata = { title: META.help.title, description: META.help.description };

export default function HelpCentre() {
  return <Placeholder heading={PLACEHOLDER.help.heading} body={PLACEHOLDER.help.body} />;
}
