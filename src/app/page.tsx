import StudioHome from "@/components/StudioHome";
import { siteUrl } from "@/lib/studio";

export const metadata = { alternates: { canonical:siteUrl } };

export default function Home() {
  return <StudioHome />;
}
