// Every category is a "stall" with its own colour.
const TONES = [
  "#ffd35c", // butter
  "#a9dcc3", // mint
  "#ffab91", // coral
  "#b5d6f6", // sky
  "#d3c4f5", // lilac
  "#cfe27a", // lime
  "#f7bcd0", // pink
  "#e6cfa6", // sand
];

export const NEUTRAL_TONE = "#f1f3ed";

export const toneAt = (index) => TONES[index % TONES.length];
