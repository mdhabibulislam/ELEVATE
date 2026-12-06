"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Field, Input, Logo, Notice } from "@/components/ui";
import { supabase, supabaseConfigured } from "@/lib/supabase";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "At least 8 characters"),
});
type Form = z.infer<typeof schema>;

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "reset" | "new-password">(() => (typeof window !== "undefined" && window.location.hash.includes("type=recovery") ? "new-password" : "signin"));
  const [message, setMessage] = useState<{ tone: "info" | "danger"; text: string } | null>(null);
  const { register, handleSubmit, getValues, formState } = useForm<Form>({ resolver: zodResolver(schema) });
  const sb = supabase();

  if (!supabaseConfigured || !sb) {
    return (
      <Wrap>
        <Notice title="No account service configured">This build runs in device-only mode. Add the Supabase environment variables to enable sign-in and sync, or go back and start in device-only mode.</Notice>
        <Button block variant="secondary" className="mt-4" onClick={() => router.replace("/welcome")}>
          Back
        </Button>
      </Wrap>
    );
  }

  const signIn = handleSubmit(async (v) => {
    setMessage(null);
    const { error } = await sb.auth.signInWithPassword(v);
    if (error) setMessage({ tone: "danger", text: error.message });
    // AppProvider reacts to the SIGNED_IN event and routes to onboarding or Today.
  });

  const sendReset = async () => {
    const email = getValues("email");
    if (!z.string().email().safeParse(email).success) return setMessage({ tone: "danger", text: "Enter your email address first." });
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/login` });
    setMessage(error ? { tone: "danger", text: error.message } : { tone: "info", text: "If that address has an account, a reset link has been sent." });
  };

  const setPassword = async () => {
    const password = getValues("password");
    if (!password || password.length < 8) return setMessage({ tone: "danger", text: "Choose a password of at least 8 characters." });
    const { error } = await sb.auth.updateUser({ password });
    if (error) return setMessage({ tone: "danger", text: error.message });
    router.replace("/today");
  };

  return (
    <Wrap>
      <h1 className="display text-5xl">{mode === "signin" ? "Sign in." : mode === "reset" ? "Reset password." : "New password."}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Private single-user access. Registration is closed.</p>
      <form onSubmit={signIn} className="mt-7 space-y-4" noValidate>
        {mode !== "new-password" && (
          <Field label="Email" error={formState.errors.email?.message}>
            <Input type="email" autoComplete="email" inputMode="email" {...register("email")} />
          </Field>
        )}
        {mode !== "reset" && (
          <Field label={mode === "new-password" ? "New password" : "Password"} error={formState.errors.password?.message}>
            <Input type="password" autoComplete={mode === "new-password" ? "new-password" : "current-password"} {...register("password")} />
          </Field>
        )}
        {message && (
          <Notice tone={message.tone === "danger" ? "danger" : "info"}>
            <span role="status">{message.text}</span>
          </Notice>
        )}
        {mode === "signin" && (
          <Button type="submit" block disabled={formState.isSubmitting}>
            {formState.isSubmitting ? "Signing in…" : "SIGN IN"}
          </Button>
        )}
        {mode === "reset" && (
          <Button block onClick={sendReset}>
            SEND RESET LINK
          </Button>
        )}
        {mode === "new-password" && (
          <Button block onClick={setPassword}>
            SAVE PASSWORD
          </Button>
        )}
      </form>
      {mode !== "new-password" && (
        <Button variant="ghost" block className="mt-2" onClick={() => setMode(mode === "signin" ? "reset" : "signin")}>
          {mode === "signin" ? "Forgot password?" : "Back to sign in"}
        </Button>
      )}
    </Wrap>
  );
}

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6" style={{ paddingTop: "calc(var(--safe-top) + 1.5rem)", paddingBottom: "calc(var(--safe-bottom) + 1.5rem)" }}>
      <Logo size={30} wordmark />
      <div className="my-auto py-10">{children}</div>
    </div>
  );
}
