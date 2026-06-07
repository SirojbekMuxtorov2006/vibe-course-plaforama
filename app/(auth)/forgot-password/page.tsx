import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-28">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Reset password</CardTitle>
          <p className="text-sm text-muted-foreground">We will send a secure recovery link to your inbox.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="email" placeholder="Email" />
          <Button className="w-full">Send reset link</Button>
        </CardContent>
      </Card>
    </section>
  );
}
