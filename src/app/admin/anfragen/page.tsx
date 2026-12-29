import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { officeMailStatus } from "@/lib/officeMail";
import { isStage, previewItems, type InboxItem } from "@/lib/inbox";
import OfficeMailTest from "@/components/admin/OfficeMailTest";
import InquiryInbox from "@/components/admin/InquiryInbox";
import styles from "@/components/admin/Inbox.module.css";

export default async function AdminAnfragen() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") redirect("/login?type=admin&next=anfragen");
  const demo = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  const items: InboxItem[] = demo ? previewItems(Date.now()) :
    (await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } })).map(item => ({
      id: item.id, name: item.name, email: item.email, phone: item.phone ?? "",
      company: item.company ?? "", message: item.message ?? "",
      status: isStage(item.status) ? item.status : "NEU",
      createdAt: item.createdAt.toISOString(),
    }));

  return (
    <div className={styles.adminPage}>
      <InquiryInbox initial={items} demo={demo} />
      {demo && <details className={styles.delivery}>
        <summary>Büroversand prüfen</summary>
        <div><OfficeMailTest mode={officeMailStatus()} /></div>
      </details>}
    </div>
  );
}
