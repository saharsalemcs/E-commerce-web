import { UserRound } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/features/auth/currentUser";

export async function AccountLink() {
  // The header must never take the whole page down with it.
  const user = await getCurrentUser().catch(() => null);
  const label = user ? user.name.split(" ")[0] : "Sign in";

  return (
    <Link
      href={user ? "/account" : "/login"}
      aria-label={user ? `My account, ${label}` : label}
      className="hover:bg-surface flex h-12 items-center gap-2 rounded-full px-3 font-semibold transition"
    >
      <UserRound aria-hidden="true" className="size-5" />
      <span className="hidden max-w-32 truncate sm:inline">{label}</span>
    </Link>
  );
}
