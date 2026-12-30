import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { AccountShell } from "@/features/account/AccountShell";
import { getAddresses, MAX_ADDRESSES } from "@/features/account/addressApi";
import { AddressCard } from "@/features/account/AddressCard";
import { requireUser } from "@/features/auth/currentUser";

export const metadata = { title: "My addresses" };

export default async function AddressesPage() {
  await requireUser("/account/addresses");
  const addresses = await getAddresses();

  const addLink = (
    <Link href="/account/addresses/new" className={buttonClass()}>
      Add an address
    </Link>
  );

  return (
    <AccountShell title="My addresses" current="/account/addresses">
      {addresses.length === 0 ? (
        <EmptyState
          title="No addresses yet"
          description="Add one, so we know where to deliver."
          action={addLink}
        />
      ) : (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {addresses.map((address) => (
              <AddressCard key={address._id} address={address} />
            ))}
          </ul>
          {addresses.length < MAX_ADDRESSES ? (
            addLink
          ) : (
            <p className="text-muted">
              You can save up to {MAX_ADDRESSES} addresses. Delete one to add
              another.
            </p>
          )}
        </>
      )}
    </AccountShell>
  );
}
