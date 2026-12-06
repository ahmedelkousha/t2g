import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { getSettings } from "@/lib/content";
import { seedSettings } from "@/lib/seed";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings().catch(() => seedSettings);
  return (
    <>
      <ScrollProgress />
      <Navbar shortName={settings.shortName} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
