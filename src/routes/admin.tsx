import type { Session } from "@supabase/supabase-js";
import { createFileRoute } from "@tanstack/react-router";
import { FileText, Inbox, LogOut, Package, Phone, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { ContactEditor } from "@/components/admin/ContactEditor";
import { EnquiriesEditor } from "@/components/admin/EnquiriesEditor";
import { ExtrasEditor } from "@/components/admin/ExtrasEditor";
import { PageEditor } from "@/components/admin/PageEditor";
import { ProductsEditor } from "@/components/admin/ProductsEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Website editor | MOH SHINE" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Admin,
});

const tabs = [
  { id: "enquiries", label: "Enquiries", icon: Inbox, view: EnquiriesEditor },
  { id: "pages", label: "Pages", icon: FileText, view: PageEditor },
  { id: "products", label: "Products", icon: Package, view: ProductsEditor },
  { id: "extras", label: "Prices & reviews", icon: Star, view: ExtrasEditor },
  { id: "contact", label: "Contact details", icon: Phone, view: ContactEditor },
] as const;

function SignIn() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const result = await supabase.auth.signInWithPassword({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    setBusy(false);
    if (!result.error) return;
    setError(
      result.error.code === "invalid_credentials"
        ? "That email or password is not correct."
        : `Could not sign in: ${result.error.message}`,
    );
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-secondary p-5">
      <form
        onSubmit={(event) => void submit(event)}
        className="w-full max-w-sm rounded-lg border border-border bg-card p-8 shadow-card"
      >
        <h1 className="font-display text-2xl font-extrabold">MOH SHINE website editor</h1>
        <div className="mt-6 space-y-5">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="mt-2 text-base"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 text-base"
            />
          </div>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={busy} className="mt-6 w-full">
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}

function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [allowed, setAllowed] = useState<boolean | "error" | undefined>(undefined);
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("enquiries");
  const userId = session?.user.id;

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  // Only decides what to show. The database itself refuses changes from anyone who is not an admin.
  useEffect(() => {
    setAllowed(undefined);
    if (!userId) return;
    let current = true;
    void supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .then(({ data, error }) => {
        if (current) setAllowed(error ? "error" : data.length > 0);
      });
    return () => {
      current = false;
    };
  }, [userId]);

  if (session === null) return <SignIn />;
  if (!session || allowed === undefined) {
    return <p className="p-10 text-muted-foreground">Loading…</p>;
  }
  if (allowed !== true) {
    return (
      <main className="mx-auto max-w-md p-10">
        <h1 className="font-display text-2xl font-bold">
          {allowed === "error"
            ? "Could not check your access"
            : "This account cannot edit the website"}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {allowed === "error"
            ? "Refresh the page to try again."
            : `You are signed in as ${session.user.email}. Ask the website owner to make this account an admin.`}
        </p>
        <Button className="mt-6" onClick={() => void supabase.auth.signOut()}>
          Sign out
        </Button>
      </main>
    );
  }

  const View = tabs.find((item) => item.id === tab)!.view;
  return (
    <div className="flex h-svh flex-col bg-background">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-primary-dark px-4 py-2.5 text-white">
        <h1 className="flex-1 font-display text-base font-extrabold sm:flex-none">
          MOH SHINE editor
        </h1>
        <nav
          aria-label="Editor"
          className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 max-sm:order-last max-sm:basis-full"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? "page" : undefined}
              onClick={() => setTab(id)}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-3 text-sm font-bold",
                tab === id ? "bg-white text-primary-dark" : "text-white hover:bg-white/10",
              )}
            >
              <Icon className="hidden size-4 sm:block" aria-hidden="true" /> {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => void supabase.auth.signOut()}
          className="flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold hover:bg-white/10"
        >
          <LogOut className="size-4" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Sign out</span>
        </button>
      </header>
      <main className="flex min-h-0 flex-1 flex-col">
        <View />
      </main>
    </div>
  );
}
