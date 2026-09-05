import { SignIn } from "@clerk/nextjs";
import { GraduationCap } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <GraduationCap className="h-10 w-10 text-primary" />
          <div className="flex flex-col items-start">
            <h1 className="text-2xl font-bold">School Management</h1>
            <p className="text-sm text-muted-foreground">System</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Sign in to access your account
        </p>
      </div>
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-card shadow-lg",
            headerTitle: "hidden",
            headerSubtitle: "hidden",
          },
        }}
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        forceRedirectUrl="/dashboard"
      />
    </div>
  );
}
