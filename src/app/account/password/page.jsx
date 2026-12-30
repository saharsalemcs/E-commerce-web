import { ActionForm } from "@/components/ui/ActionForm";
import { changePassword } from "@/features/account/accountActions";
import { AccountShell } from "@/features/account/AccountShell";
import { requireUser } from "@/features/auth/currentUser";

export const metadata = { title: "Change password" };

const FIELDS = [
  {
    name: "currentPassword",
    label: "Current password",
    type: "password",
    autoComplete: "current-password",
  },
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

export default async function PasswordPage() {
  await requireUser("/account/password");

  return (
    <AccountShell title="Change password" current="/account/password">
      <div className="max-w-md">
        <ActionForm
          action={changePassword}
          fields={FIELDS}
          submitLabel="Change password"
        />
      </div>
    </AccountShell>
  );
}
