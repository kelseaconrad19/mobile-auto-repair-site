import Link from "next/link";
import { logoutAdmin } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

const adminNav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/requests", label: "Requests" },
  { href: "/admin/settings", label: "Settings" }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-secondary/55">
      <header className="border-b bg-card">
        <div className="container-page flex min-h-16 flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold text-primary">Admin Dashboard</p>
            <p className="text-xs text-muted-foreground">Manual review only. No automated booking or payments.</p>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            {adminNav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-primary">
                {item.label}
              </Link>
            ))}
            <form action={logoutAdmin}>
              <Button type="submit" variant="outline" size="sm">
                Sign Out
              </Button>
            </form>
          </nav>
        </div>
      </header>
      <div className="container-page py-8">{children}</div>
    </div>
  );
}
