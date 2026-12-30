import { ActionForm } from "@/components/ui/ActionForm";
import { updateProfile } from "@/features/account/accountActions";
import { AccountShell } from "@/features/account/AccountShell";
import { requireUser } from "@/features/auth/currentUser";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const { name, email, phone } = await requireUser("/account");

  return (
    <AccountShell title="My details" current="/account">
      <div className="max-w-md space-y-6">
        <p>
          <span className="text-muted block text-sm">Email</span>
          <span className="font-semibold break-all">{email}</span>
        </p>
        <ActionForm
          action={updateProfile}
          fields={[
            {
              name: "name",
              label: "Name",
              autoComplete: "name",
              defaultValue: name,
            },
            {
              name: "phone",
              label: "Mobile number",
              type: "tel",
              autoComplete: "tel-national",
              defaultValue: phone,
            },
          ]}
          submitLabel="Save details"
        />
      </div>
    </AccountShell>
  );
}
