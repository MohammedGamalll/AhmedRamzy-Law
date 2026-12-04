import { SiteShell } from "@/components/layout/SiteShell";

export default function HomePage() {
  return <SiteShell year={new Date().getFullYear()} />;
}
