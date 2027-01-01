"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Input } from "./form";
import { RansomText } from "./ransom-text";

export interface LoginDetails {
  email: string;
  password: string;
  /** Only when signing up. */
  name?: string;
}

/** Give back a message when it didn't work, and nothing when it did. */
type Submit = (details: LoginDetails) => Promise<string | void> | string | void;

export interface LoginPageProps {
  brand: string;
  onSignIn: Submit;
  /** Leave it out if people can't sign up by themselves. */
  onSignUp?: Submit;
  forgotHref?: string;
  /** Other ways in, such as a Google button. */
  children?: ReactNode;
  className?: string;
}

const MIN_PASSWORD = 8;

/** Sign in and sign up, on one page. */
export function LoginPage({
  brand,
  onSignIn,
  onSignUp,
  forgotHref,
  children,
  className,
}: LoginPageProps) {
  const [joining, setJoining] = useState(false);
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [errors, setErrors] = useState<Partial<LoginDetails>>({});

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "");
    const [name, email, password] = [read("name").trim(), read("email").trim(), read("password")];

    const wrong: Partial<LoginDetails> = {};
    if (joining && !name) wrong.name = "Tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) wrong.email = "That doesn't look like an email.";
    if (!password) wrong.password = "Type your password.";
    else if (joining && password.length < MIN_PASSWORD)
      wrong.password = `Use at least ${MIN_PASSWORD} characters.`;
    setErrors(wrong);
    setProblem("");
    const first = Object.keys(wrong)[0];
    if (first) {
      form.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
      return;
    }

    setBusy(true);
    try {
      const details = joining ? { name, email, password } : { email, password };
      setProblem((await (joining ? onSignUp : onSignIn)?.(details)) ?? "");
    } catch {
      setProblem("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main
      data-slot="heist-login-page"
      className={cn(
        "relative isolate grid min-h-dvh grid-cols-[minmax(0,1fr)] content-start gap-x-16 gap-y-10 overflow-clip bg-heist-accent px-6 py-10 text-heist-on-accent sm:px-12 lg:grid-cols-2 lg:content-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="heist-halftone absolute inset-0 -z-10 text-heist-ink/20 [mask-image:linear-gradient(150deg,black,transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-heist-ink max-lg:[clip-path:polygon(0_15rem,100%_10rem,100%_100%,0_100%)] lg:[clip-path:polygon(58%_0,100%_0,100%_100%,40%_100%)]"
      />
      <div className="self-center lg:justify-self-center">
        <RansomText seed={8} className="text-[clamp(2.75rem,13vw,6rem)] lg:text-[clamp(4rem,7vw,7rem)]">
          {brand}
        </RansomText>
      </div>
      <div className="relative isolate mx-auto w-full max-w-md self-center p-7 text-heist-ink before:absolute before:inset-0 before:-z-10 before:bg-heist-paper before:[clip-path:polygon(0_12px,calc(100%-10px)_0,100%_calc(100%-10px),12px_100%)] after:absolute after:-inset-2 after:-z-20 after:bg-heist-accent after:[clip-path:polygon(10px_0,100%_12px,calc(100%-12px)_100%,0_calc(100%-8px))] sm:p-9">
        <h1 className="w-fit -rotate-2 bg-heist-ink px-4 py-2 font-heist text-3xl leading-tight text-heist-paper uppercase">
          {joining ? "Join us" : "Welcome back"}
        </h1>
        <form noValidate onSubmit={submit} className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5">
          {joining && (
            <Input label="Name" name="name" autoComplete="name" error={errors.name} />
          )}
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
          <div className="relative">
            <Input
              label="Password"
              name="password"
              type={visible ? "text" : "password"}
              autoComplete={joining ? "new-password" : "current-password"}
              error={errors.password}
            />
            <button
              type="button"
              aria-pressed={visible}
              onClick={() => setVisible((now) => !now)}
              className="heist-focus absolute top-0 right-0 cursor-pointer px-1 font-semibold underline underline-offset-4"
            >
              Show<span className="sr-only"> password</span>
            </button>
          </div>
          <p role="alert" className={cn("font-bold", !problem && "sr-only")}>
            {problem}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <Button type="submit" size="lg" aria-disabled={busy}>
              {busy ? "One moment" : joining ? "Sign up" : "Sign in"}
            </Button>
            {forgotHref && !joining && (
              <a className="heist-focus font-semibold underline underline-offset-4" href={forgotHref}>
                Forgot it?
              </a>
            )}
          </div>
        </form>
        {children && <div className="mt-6 grid gap-3">{children}</div>}
        {onSignUp && (
          <p className="mt-7">
            {joining ? "Been here before?" : "New here?"}{" "}
            <button
              type="button"
              onClick={() => {
                setJoining((now) => !now);
                setErrors({});
                setProblem("");
              }}
              className="heist-focus cursor-pointer font-semibold underline underline-offset-4"
            >
              {joining ? "Sign in" : "Make an account"}
            </button>
          </p>
        )}
      </div>
    </main>
  );
}
