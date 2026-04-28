import { SiteShell } from "@/components/SiteShell";

export default function VisitorLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell variant="visitor">{children}</SiteShell>;
}
