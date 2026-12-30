// The values the API accepts.
const VALUES = [
  "alexandria",
  "aswan",
  "asyut",
  "beheira",
  "beni_suef",
  "cairo",
  "dakahlia",
  "damietta",
  "faiyum",
  "gharbia",
  "giza",
  "ismailia",
  "kafr_el_sheikh",
  "luxor",
  "matrouh",
  "minya",
  "monufia",
  "new_valley",
  "north_sinai",
  "port_said",
  "qalyubia",
  "qena",
  "red_sea",
  "sharqia",
  "sohag",
  "south_sinai",
  "suez",
];

// "kafr_el_sheikh" becomes "Kafr El Sheikh".
export const governorateLabel = (value) =>
  value
    .split("_")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

export const GOVERNORATE_OPTIONS = VALUES.map((value) => ({
  value,
  label: governorateLabel(value),
}));
