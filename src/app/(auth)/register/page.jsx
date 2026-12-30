import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ui/ActionForm";
import { register } from "@/features/auth/authActions";
import { AuthHeading } from "@/features/auth/AuthHeading";
import { AuthShell } from "@/features/auth/AuthShell";
import { getCurrentUser } from "@/features/auth/currentUser";
import { safeNextPath, withNext } from "@/features/auth/nextPath";

export const metadata = { title: "Create account" };

const FIELDS = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "phone",
    label: "Mobile number",
    type: "tel",
    autoComplete: "tel-national",
    placeholder: "01012345678",
  },
  {
    name: "password",
    label: "Password (8 characters or more)",
    type: "password",
    minLength: 8,
    autoComplete: "new-password",
  },
  {
    name: "passwordConfirm",
    label: "Repeat the password",
    type: "password",
    autoComplete: "new-password",
  },
];

export default async function RegisterPage({ searchParams }) {
  const next = safeNextPath((await searchParams).next);
  if (await getCurrentUser()) redirect(next);

  return (
    <AuthShell>
      <AuthHeading title="Create account">
        Already have one? <Link href={withNext("/login", next)}>Sign in</Link>
      </AuthHeading>
      <ActionForm
        action={register}
        fields={FIELDS}
        submitLabel="Create account"
        hidden={{ next }}
      />
    </AuthShell>
  );
}
