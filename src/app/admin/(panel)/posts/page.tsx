import ContentManager from "@/components/admin/ContentManager";

export const dynamic = "force-dynamic";

export default function AdminPostsPage() {
  return <ContentManager collection="posts" title="Blog posts" />;
}
