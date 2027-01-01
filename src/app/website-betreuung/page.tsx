import ServiceDetail from "@/components/ServiceDetail";
import { serviceMetadata } from "@/lib/servicePages";

export const metadata = serviceMetadata("website-betreuung");
export const dynamic = "force-dynamic";

export default function Page() {
  return <ServiceDetail slug="website-betreuung" />;
}
