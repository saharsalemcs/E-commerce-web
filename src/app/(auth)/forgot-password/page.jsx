import Link from "next/link";
import { ActionForm } from "@/components/ui/ActionForm";
import { forgotPassword } from "@/features/auth/authActions";
import { AuthHeading } from "@/features/auth/AuthHeading";
import { AuthShell } from "@/features/auth/AuthShell";

export const metadata = { title: "Forgot password" };

const FIELDS = [
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];

export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <AuthHeading title="Forgot your password?">
        We will email you a code to choose a new one.
      </AuthHeading>
      <ActionForm
        action={forgotPassword}
        fields={FIELDS}
        submitLabel="Email me a code"
      />
      <p>
        <Link href="/login">Back to sign in</Link>
      </p>
    </AuthShell>
  );
}
