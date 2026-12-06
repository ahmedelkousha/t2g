import ContentManager from "@/components/admin/ContentManager";

export const dynamic = "force-dynamic";

export default function AdminServicesPage() {
  return <ContentManager collection="services" title="Services" />;
}
