"use client";

import type { InboxItem } from "@/lib/inbox";
import type { InquiryFields } from "@/lib/inquiry";

// This single-use handoff between two Next.js routes is local to the tab.
// Never put a contact address or message in a URL, cookie or browser storage.
let draft: InboxItem | null = null;
export function stageDraft(fields: InquiryFields) {
  if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") {
    draft = { ...fields, id: "formular", status: "NEU", createdAt: new Date().toISOString() };
  }
}

export function takeDraft() {
  const result = draft;
  draft = null;
  return result;
}
