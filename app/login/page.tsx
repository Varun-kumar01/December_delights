import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/auth-forms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Login" };

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect(user.role === "ADMIN" ? "/admin" : "/portal");
  }

  return (
    <main className="min-h-screen bg-coffee-cream pt-28">
      <section className="container flex min-h-[calc(100vh-7rem)] items-center justify-center py-12">
        <Card className="w-full max-w-md border-coffee-muted bg-white shadow-none">
          <CardHeader>
            <p className="text-sm font-semibold text-coffee-gold">December Delights</p>
            <CardTitle className="font-serif text-4xl">Login</CardTitle>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
