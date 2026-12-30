import { Price } from "@/components/ui/Price";

function Row({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// Takes a quote or an order: both use the same names.
export function Totals({ amounts }) {
  const { subtotal, discount, shippingFee, total, coupon } = amounts;

  return (
    <dl className="space-y-2">
      <Row label="Subtotal">
        <Price piasters={subtotal} />
      </Row>
      {coupon && (
        <Row label={`Coupon ${coupon.code}`}>
          <Price piasters={-discount} className="text-success" />
        </Row>
      )}
      <Row label="Delivery">
        {shippingFee === 0 ? "Free" : <Price piasters={shippingFee} />}
      </Row>
      <div className="border-line border-t pt-3">
        <Row label="Total">
          <Price piasters={total} className="text-2xl" />
        </Row>
      </div>
    </dl>
  );
}
