import { ActionForm } from "@/components/ui/ActionForm";
import { saveAddress } from "./accountActions";
import { GOVERNORATE_OPTIONS } from "./governorates";

// `values` is the address to edit, or first suggestions for a new one.
// `hidden` goes to the action unchanged.
export function AddressForm({ values, hidden }) {
  // The API can change a saved optional field but not empty it, so a field that
  // already has a text stays required.
  const optional = (name, label) =>
    values[name]
      ? { name, label }
      : { name, label: `${label} (optional)`, required: false };

  const fields = [
    {
      name: "label",
      label: "Address name",
      placeholder: "Home, Work",
      maxLength: 30,
    },
    {
      name: "recipientName",
      label: "Recipient",
      autoComplete: "name",
      minLength: 2,
      maxLength: 40,
    },
    {
      name: "phone",
      label: "Mobile number",
      type: "tel",
      autoComplete: "tel-national",
    },
    { name: "governorate", label: "Governorate", options: GOVERNORATE_OPTIONS },
    {
      name: "city",
      label: "City or area",
      autoComplete: "address-level2",
      maxLength: 60,
    },
    { name: "street", label: "Street", maxLength: 100 },
    { name: "building", label: "Building", maxLength: 30 },
    { ...optional("apartment", "Apartment"), maxLength: 30 },
    { ...optional("notes", "Notes for the driver"), maxLength: 300 },
  ];

  return (
    <div className="max-w-2xl">
      <ActionForm
        action={saveAddress}
        className="sm:grid-cols-2"
        fields={fields.map((field) => ({
          ...field,
          defaultValue: values[field.name],
        }))}
        hidden={hidden}
        submitLabel="Save address"
      />
    </div>
  );
}
