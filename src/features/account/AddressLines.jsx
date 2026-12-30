import { governorateLabel } from "./governorates";

// A saved address, or the copy of it that an order keeps.
export function AddressLines({ address }) {
  const { apartment, notes } = address;
  const street = [
    `${address.building} ${address.street}`,
    apartment && `Apartment ${apartment}`,
  ];

  return (
    <address className="flex-1 break-words not-italic">
      {address.recipientName}
      <br />
      {street.filter(Boolean).join(", ")}
      <br />
      {address.city}, {governorateLabel(address.governorate)}
      <br />
      {address.phone}
      {notes && <span className="text-muted mt-2 block">{notes}</span>}
    </address>
  );
}
