/* Get chip color based on value */
export const getChipColor = (value) => {
  if (value?.startsWith("Low")) return "low";
  if (value?.startsWith("Medium")) return "medium";
  if (value?.startsWith("High")) return "high";

  return "neutral";
};

/* Values that should not be displayed as chips */
const hiddenChipValues = [
  "No Date",
  "No Priority",
  "No Difficulty",
  "Unassigned",
];

/* Check whether a chip should be displayed */
export const shouldShowChip = (value) => {
  return !hiddenChipValues.includes(value);
};
