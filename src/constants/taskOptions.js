// Priority
export const NO_PRIORITY = "No Priority";
export const LOW_PRIORITY = "Low Priority";
export const MEDIUM_PRIORITY = "Medium Priority";
export const HIGH_PRIORITY = "High Priority";

export const PRIORITY_OPTIONS = [
  NO_PRIORITY,
  LOW_PRIORITY,
  MEDIUM_PRIORITY,
  HIGH_PRIORITY,
];

// Lower rank = sorted first
export const PRIORITY_RANK = {
  [HIGH_PRIORITY]: 0,
  [MEDIUM_PRIORITY]: 1,
  [LOW_PRIORITY]: 2,
};

// Difficulty
export const NO_DIFFICULTY = "No Difficulty";
export const LOW_DIFFICULTY = "Low Difficulty";
export const MEDIUM_DIFFICULTY = "Medium Difficulty";
export const HIGH_DIFFICULTY = "High Difficulty";

export const DIFFICULTY_OPTIONS = [
  NO_DIFFICULTY,
  LOW_DIFFICULTY,
  MEDIUM_DIFFICULTY,
  HIGH_DIFFICULTY,
];

export const DIFFICULTY_RANK = {
  [HIGH_DIFFICULTY]: 0,
  [MEDIUM_DIFFICULTY]: 1,
  [LOW_DIFFICULTY]: 2,
};

// Other "empty" placeholder values
export const UNASSIGNED = "Unassigned";
export const NO_DATE = "No Date";

// Values that should not be shown as chips
export const HIDDEN_CHIP_VALUES = [
  NO_DATE,
  NO_PRIORITY,
  NO_DIFFICULTY,
  UNASSIGNED,
];