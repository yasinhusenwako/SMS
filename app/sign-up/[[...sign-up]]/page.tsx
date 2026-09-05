import { SignUp } from "@clerk/nextjs";
import { GraduationCap } from "lucide-react";

export default function SignUpPage() {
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
          Create your account to get started
        </p>
      </div>
      <SignUp
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-card shadow-lg",
            headerTitle: "hidden",
            headerSubtitle: "hidden",
          },
        }}
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        forceRedirectUrl="/dashboard"
      />
    </div>
  );
}
