import { prisma } from "@/lib/prisma";

export const portraitKey = "studio_founder_avatar";

export async function publishedPortrait() {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return null;
  try {
    const row = await prisma.siteContent.findUnique({
      where: { key: portraitKey }, select: { value: true },
    });
    const data = row?.value;
    if (data && data.length <= 160000 && /^UklGR[A-Za-z0-9+/]+={0,2}$/.test(data)) {
      return "data:image/webp;base64," + data;
    }
  } catch {
    // The logo also works while the content store is unavailable.
  }
  return null;
}
