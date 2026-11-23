import { notFound } from "next/navigation";
import { isJournalLive } from "@/lib/journal";

export const metadata = {
  title: "Journal",
  description: "Hair-care guides from Ma Hair.",
};

// Hidden until the first post exists (see lib/journal.js). The post list
// and MDX rendering are built when the first guide is ready.
export default function JournalPage() {
  if (!isJournalLive) notFound();
  return null;
}
