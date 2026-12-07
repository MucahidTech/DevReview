import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import { SignInForm } from "./sign-in-form";

interface SignInPageProps {
  searchParams: Promise<{ callbackUrl?: string }>;
}

async function SignInGate({ searchParams }: SignInPageProps) {
  await connection();
  const session = await auth();
  if (session) {
    redirect("/admin");
  }

  const params = await searchParams;
  return <SignInForm callbackUrl={params.callbackUrl} />;
}

export default function SignInPage({ searchParams }: SignInPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Suspense fallback={<div className="text-muted-foreground">Loading...</div>}>
        <SignInGate searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
