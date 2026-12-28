import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { officeMailStatus } from "@/lib/officeMail";
import { isStage, previewItems, type InboxItem } from "@/lib/inbox";
import OfficeMailTest from "@/components/admin/OfficeMailTest";
import InquiryInbox from "@/components/admin/InquiryInbox";

export default async function AdminAnfragen() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") redirect("/login?type=admin");
  const demo = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  const items: InboxItem[] = demo ? previewItems(Date.now()) :
    (await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } })).map(item => ({
      id: item.id, name: item.name, email: item.email, phone: item.phone ?? "",
      company: item.company ?? "", message: item.message ?? "",
      status: isStage(item.status) ? item.status : "NEU",
      createdAt: item.createdAt.toISOString(),
    }));

  return (
    <>
      <InquiryInbox initial={items} demo={demo} />
      <details className="mx-auto max-w-7xl px-6 pb-12 text-sm text-slate-300">
        <summary className="mb-3 cursor-pointer">Büroversand prüfen</summary>
        <OfficeMailTest mode={officeMailStatus()} />
      </details>
    </>
  );
}
