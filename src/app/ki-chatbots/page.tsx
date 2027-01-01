import ServiceDetail from "@/components/ServiceDetail";
import { serviceMetadata } from "@/lib/servicePages";

export const metadata = serviceMetadata("ki-chatbots");
export const dynamic = "force-dynamic";

export default function Page() {
  return <ServiceDetail slug="ki-chatbots" />;
}
