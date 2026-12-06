import ContentManager from "@/components/admin/ContentManager";

export const dynamic = "force-dynamic";

export default function AdminProjectsPage() {
  return <ContentManager collection="projects" title="Projects" />;
}
