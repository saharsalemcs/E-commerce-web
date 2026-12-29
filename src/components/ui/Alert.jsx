import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  error: { icon: CircleAlert, style: "bg-danger/10 text-danger" },
  success: { icon: CircleCheck, style: "bg-success/10 text-success" },
};

export function Alert({ tone = "error", children }) {
  const { icon: Icon, style } = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2 rounded-lg p-3 text-sm", style)}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
