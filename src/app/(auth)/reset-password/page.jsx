import Link from "next/link";
import { ActionForm } from "@/components/ui/ActionForm";
import { Alert } from "@/components/ui/Alert";
import { resetPassword } from "@/features/auth/authActions";
import { AuthHeading } from "@/features/auth/AuthHeading";
import { AuthShell } from "@/features/auth/AuthShell";

export const metadata = { title: "Choose a new password" };

const FIELDS = [
  { name: "token", label: "Code from the email", autoComplete: "off" },
  {
    name: "newPassword",
    label: "New password (8 characters or more)",
    type: "password",
    minLength: 8,
    autoComplete: "new-password",
  },
  {
    name: "passwordConfirm",
    label: "Repeat the new password",
    type: "password",
    autoComplete: "new-password",
  },
];

export default async function ResetPasswordPage({ searchParams }) {
  const { sent } = await searchParams;

  return (
    <AuthShell>
      <AuthHeading title="Choose a new password">
        No code yet? <Link href="/forgot-password">Send one</Link>
      </AuthHeading>
      {/* The same words for every email, so nobody can test who has an account. */}
      {sent && (
        <Alert tone="success">
          If that email is registered, a code is on its way. Copy the token from
          the email into the first field.
        </Alert>
      )}
      <ActionForm
        action={resetPassword}
        fields={FIELDS}
        submitLabel="Change password"
      />
    </AuthShell>
  );
}
