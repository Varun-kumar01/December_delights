"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2, LogIn, UserPlus } from "lucide-react";
import { loginAction, registerAction, type AuthActionState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="grid gap-4">
      <Field name="email" label="Email" type="email" error={state.errors?.email?.[0]} />
      <Field name="password" label="Password" type="password" error={state.errors?.password?.[0]} />
      {state.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <Button type="submit" disabled={pending} className="h-11">
        {pending ? <Loader2 className="mr-2 size-4 animate-spin" /> : <LogIn className="mr-2 size-4" />}
        Login
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        New applicant?{" "}
        <Link href="/register" className="font-semibold text-primary">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initialState);

  return (
    <form action={formAction} className="grid gap-4">
      <Field name="fullName" label="Full name" error={state.errors?.fullName?.[0]} />
      <Field name="email" label="Email" type="email" error={state.errors?.email?.[0]} />
      <Field name="mobile" label="Mobile" error={state.errors?.mobile?.[0]} />
      <Field name="password" label="Password" type="password" error={state.errors?.password?.[0]} />
      {state.message ? <p className="text-sm text-destructive">{state.message}</p> : null}
      <Button type="submit" disabled={pending} className="h-11">
        {pending ? <Loader2 className="mr-2 size-4 animate-spin" /> : <UserPlus className="mr-2 size-4" />}
        Create Account
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-primary">
          Login
        </Link>
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  error,
}: {
  name: string;
  label: string;
  type?: string;
  error?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <Input name={name} type={type} required autoComplete={type === "password" ? "current-password" : name} />
      {error ? <span className="text-xs text-destructive">{error}</span> : null}
    </label>
  );
}
