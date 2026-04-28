import { SiteShell } from "@/components/SiteShell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell variant="dashboard">{children}</SiteShell>;
}
