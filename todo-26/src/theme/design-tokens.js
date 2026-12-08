// Primitives
const primitives = {
  teal: {
    100: "#D9EEEE",
    600: "#006666",
    800: "#004C4C",
  },
  amber: {
    100: "#FAF6ED",
    400: "#F4B942",
    800: "#805500",
  },
  red: {
    100: "#FDF2F1",
    200: "#EED0CE",
    600: "#B42318",
    800: "#801B12",
  },
  blue: {
    100: "#F2F7FA",
    600: "#145B85",
  },
  green: {
    100: "#F1F7F3",
    600: "#176B45",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F7F8F6",
    200: "#E4E7E5",
    500: "#6B7573",
    900: "#202B29",
  },
};

// Semantic colors
const primary = {
  light: primitives.teal[100],
  main: primitives.teal[600],
  dark: primitives.teal[800],
  contrastText: primitives.neutral[0],
};

const secondary = {
  light: primitives.amber[100],
  main: primitives.amber[400],
  dark: primitives.amber[800],
  contrastText: primitives.neutral[900],
};

const error = {
  light: primitives.red[100],
  main: primitives.red[600],
  dark: primitives.red[800],
  contrastText: primitives.neutral[0],
  hoverSoft: primitives.red[200],
};

// Composed palette
export const palette = {
  primary,
  secondary,
  error,
  danger: error,

  text: {
    primary: primitives.neutral[900],
    secondary: primitives.teal[800],
    disabled: primitives.neutral[500],
  },

  background: {
    default: primitives.neutral[50],
    paper: primitives.neutral[0],
  },

  action: {
    disabledDark: primitives.neutral[500],
    disabledLight: primitives.neutral[0],
  },

  input: {
    border: {
      default: primitives.neutral[500],
      hover: primary.main,
      focus: primary.main,
      error: error.main,
    },
    text: {
      placeholder: primitives.neutral[500],
      label: primitives.teal[800],
    },
  },

  chip: {
    neutral: { text: primitives.blue[600], background: primitives.blue[100] },
    low: { text: primitives.green[600], background: primitives.green[100] },
    medium: { text: primitives.amber[800], background: primitives.amber[100] },
    high: { text: primitives.red[600], background: primitives.red[100] },
  },
};

// Typography
export const typography = {
  fontFamily: "Roboto, sans-serif",

  allVariants: {
    lineHeight: 1.5,
  },

  h1: {
    fontSize: "3rem", // 48px
    lineHeight: 1.2,
    fontWeight: 500,
    fontVariant: "small-caps",
    color: palette.text.secondary,
  },

  h2: {
    fontSize: "1.25rem", // 20px
    lineHeight: 1.3,
    fontWeight: 500,
    fontVariant: "small-caps",
    color: palette.text.secondary,
  },

  body1: {
    fontSize: "1rem", // 16px
  },

  button: {
    fontSize: "1rem", // 16px
    fontVariant: "small-caps",
    letterSpacing: "0.46px",
    textTransform: "none",
  },

  chip: {
    fontSize: "0.875rem", // 14px
  },
};

// Layout, shape, and borders
export const spacingStep = 4; // theme.spacing(1) = 4px

export const shape = {
  borderRadius: {
    default: 4,
    chip: 100,
  },
};

export const borders = {
  width: {
    default: 1,
  },
};
