import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ui/ActionForm";
import { Alert } from "@/components/ui/Alert";
import { login } from "@/features/auth/authActions";
import { AuthHeading } from "@/features/auth/AuthHeading";
import { AuthShell } from "@/features/auth/AuthShell";
import { getCurrentUser } from "@/features/auth/currentUser";
import { safeNextPath, withNext } from "@/features/auth/nextPath";

export const metadata = { title: "Sign in" };

const FIELDS = [
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "current-password",
  },
];

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  if (await getCurrentUser()) redirect(next);

  return (
    <AuthShell>
      <AuthHeading title="Sign in">
        New here? <Link href={withNext("/register", next)}>Create account</Link>
      </AuthHeading>
      {params.reset && (
        <Alert tone="success">
          Your password was changed. Sign in with the new one.
        </Alert>
      )}
      <ActionForm
        action={login}
        fields={FIELDS}
        submitLabel="Sign in"
        hidden={{ next }}
      />
      <p>
        <Link href="/forgot-password">Forgot your password?</Link>
      </p>
    </AuthShell>
  );
}
