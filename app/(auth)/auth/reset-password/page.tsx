import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AuthWrapper from "../../_components/auth-wrapper";
import ResetPasswordForm from "../../_components/forms/reset-password";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function page({
  searchParams,
}: {
  searchParams: { token?: string; error?: string };
}) {
  const { token, error } = await searchParams;
  if (token == null || error != null) {
    return (
      <div className="my-6 px-4">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Invalid Reset Link</CardTitle>
            <CardDescription>
              The password reset link is invalid or has expired.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="accent" className="w-full" asChild>
              <Link href="/auth/login">Back to Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AuthWrapper
      title="Reset Your Password"
      description="Please enter your new password"
      reset={true}
      login={false}
    >
      <ResetPasswordForm />
    </AuthWrapper>
  );
}
