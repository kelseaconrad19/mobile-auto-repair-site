import { Wrench } from "lucide-react";
import { loginAdmin } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { getMaybeAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin Login"
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { profile } = await getMaybeAdmin();
  if (profile) redirect("/admin");
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-secondary/60 px-4 py-10">
      <form action={loginAdmin} className="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-primary">Admin Login</h1>
            <p className="text-sm text-muted-foreground">Quote requests and customer data are private.</p>
          </div>
        </div>
        {params.error ? <p className="mb-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">Login failed. Check your email and password.</p> : null}
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required autoComplete="current-password" />
          </div>
          <Button type="submit" variant="accent">
            Sign In
          </Button>
        </div>
      </form>
    </main>
  );
}
