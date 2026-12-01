import type { Metadata } from "next";

import { Placeholder } from "@/components/Placeholder";
import { META, PLACEHOLDER } from "@/content/additions";

export const metadata: Metadata = { title: META.privacy.title, description: META.privacy.description };

export default function PrivacyPolicy() {
  return <Placeholder heading={PLACEHOLDER.privacy.heading} body={PLACEHOLDER.privacy.body} />;
}
