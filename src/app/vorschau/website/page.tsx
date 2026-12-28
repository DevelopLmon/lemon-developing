import StudioHome from "@/components/StudioHome";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { robots:{index:false,follow:false} };

export default function CustomerView() {
  if (process.env.NEXT_PUBLIC_STUDIO_PREVIEW !== "1") notFound();
  return <StudioHome customerView />;
}
