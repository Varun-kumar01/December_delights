import { Bell, FileUp, UserRound, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Applicant Portal" };

export default async function PortalPage() {
  const user = await requireUser();

  return (
    <main className="min-h-screen bg-coffee-cream pt-28">
      <section className="container py-12">
        <p className="text-sm font-semibold text-coffee-gold">Applicant portal</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-5xl font-semibold">Welcome, {user.fullName.split(" ")[0]}.</h1>
          <form action={logoutAction}>
            <Button type="submit" variant="outline">Logout</Button>
          </form>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Panel icon={UserRound} title="Profile" text="Manage personal details and business information." />
          <Panel icon={Bell} title="Notifications" text="View admin messages, document requests, and status changes." />
          <Panel icon={FileUp} title="Documents" text="Upload additional files requested by verification teams." />
        </div>
        <div className="mt-8 border border-coffee-muted bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Application status</h2>
            <Badge>UNDER_REVIEW</Badge>
          </div>
          <p className="mt-3 text-muted-foreground">You are signed in as {user.email}. Live application data will connect to Prisma-backed workflows in the next backend phase.</p>
        </div>
      </section>
    </main>
  );
}

function Panel({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="border border-coffee-muted bg-white p-6">
      <Icon className="mb-8 size-7 text-coffee-gold" />
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}
