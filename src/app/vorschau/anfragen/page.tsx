import { notFound } from "next/navigation";
import { previewItems } from "@/lib/inbox";
import InquiryInbox from "@/components/admin/InquiryInbox";

export const dynamic = "force-dynamic";
export const metadata = { title: "Anfragen testen", robots: { index: false, follow: false } };

export default function PreviewInbox() {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW !== "1") notFound();
  return (
    <main>
      <InquiryInbox initial={previewItems(Date.now())} demo standalone />
    </main>
  );
}
