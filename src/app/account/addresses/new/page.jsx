import { AccountShell } from "@/features/account/AccountShell";
import { AddressForm } from "@/features/account/AddressForm";
import { requireUser } from "@/features/auth/currentUser";

export const metadata = { title: "Add an address" };

export default async function NewAddressPage({ searchParams }) {
  // The checkout sends the customer here and gets them back with the address.
  const { from, coupon } = await searchParams;
  const hidden =
    from === "checkout"
      ? { from, coupon: typeof coupon === "string" ? coupon : "" }
      : {};
  const { name, phone } = await requireUser(
    `/account/addresses/new?${new URLSearchParams(hidden)}`,
  );

  return (
    <AccountShell title="Add an address" current="/account/addresses">
      <AddressForm values={{ recipientName: name, phone }} hidden={hidden} />
    </AccountShell>
  );
}
