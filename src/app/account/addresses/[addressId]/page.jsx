import { notFound } from "next/navigation";
import { AccountShell } from "@/features/account/AccountShell";
import { getAddress } from "@/features/account/addressApi";
import { AddressForm } from "@/features/account/AddressForm";
import { requireUser } from "@/features/auth/currentUser";

export const metadata = { title: "Edit address" };

export default async function EditAddressPage({ params }) {
  const { addressId } = await params;
  await requireUser(`/account/addresses/${addressId}`);
  const address = (await getAddress(addressId)) ?? notFound();

  return (
    <AccountShell title="Edit address" current="/account/addresses">
      <AddressForm values={address} hidden={{ addressId }} />
    </AccountShell>
  );
}
