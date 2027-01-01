"use client";

import { LoginPage } from "@/registry/heist/login-page";

const wait = () => new Promise((resolve) => setTimeout(resolve, 700));

export default function Page() {
  return (
    <LoginPage
      brand="Hideout"
      onSignIn={async () => {
        await wait();
        return "This is a demo, so nobody gets in. Nothing was sent.";
      }}
      onSignUp={async () => {
        await wait();
        return "This is a demo, so no account was made. Nothing was sent.";
      }}
    />
  );
}
