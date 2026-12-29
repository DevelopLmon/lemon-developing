import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { readPost } from "@/lib/requestGuard";
import { portraitKey } from "@/lib/studioPortrait";
import sharp from "sharp";

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1") return new Response(null, {status:404});
  const session = await auth();
  if ((session?.user as {role?:string}|undefined)?.role !== "ADMIN") return new Response(null, {status:403});
  const {input, status} = await readPost(request, 180000);
  if (!input) return new Response(null, {status});
  const {photo} = input;
  let value = "";
  if (photo !== null) {
    if (typeof photo !== "string" || !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(photo))
      return new Response(null, {status:400});
    try {
      // Only a thumbnail is sent by the editor. Re-encode without metadata.
      const image = sharp(Buffer.from(photo.split(",")[1], "base64"), {limitInputPixels: 256*256, failOn:"warning"});
      const meta = await image.metadata();
      if (meta.format !== "jpeg" || meta.width !== 240 || meta.height !== 240) return new Response(null,{status:400});
      value = (await image.webp({quality:90}).toBuffer()).toString("base64");
    } catch { return new Response(null, {status:400}); }
  }
  try {
    if (!value) {
      await prisma.siteContent.deleteMany({where:{key:portraitKey}});
    } else {
      await prisma.siteContent.upsert({
        where:{key:portraitKey}, create:{key:portraitKey, section:"Über uns", label:"Profilbild", value}, update:{value}
      });
    }
    revalidatePath("/");
    revalidatePath("/admin/inhalt");
    return Response.json({photo:value ? "data:image/webp;base64," + value : null});
  } catch { return new Response(null, {status:503}); }
}
