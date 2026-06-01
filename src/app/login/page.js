"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (event) => {
    event.preventDefault();
    router.push("/");
  };

  return (
    <div className="flex min-h-[calc(100vh-2rem)] items-center justify-center">
      <div className="w-full max-w-md">
        <Card className="border-border/60 bg-card/70 shadow-sm backdrop-blur">
          <CardHeader>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>Sign in to continue to your dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <span className="text-sm font-medium">Email</span>
                <Input type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <span className="text-sm font-medium">Password</span>
                <Input type="password" placeholder="••••••••" />
              </div>
              <Button className="w-full" type="submit">
                Sign in
              </Button>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>New here?</span>
                <Link href="/" className="text-foreground underline underline-offset-4">
                  Back to dashboard
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
