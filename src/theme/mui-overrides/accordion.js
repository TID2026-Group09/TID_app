export const accordionTheme = {
  MuiAccordion: {
    defaultProps: {
      // Remove MUI's default vertical margins when an accordion expands
      disableGutters: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        // Match the visual styling of .surface cards
        borderRadius: theme.shape.borderRadius,
        padding: theme.spacing(4),
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
        // Hide MUI's built-in top divider line
        "&::before": {
          display: "none",
        },
      }),
    },
  },
  MuiAccordionSummary: {
    styleOverrides: {
      root: ({ theme }) => ({
        // Remove default header padding and min-height so outer accordion padding controls spacing
        padding: 0,
        minHeight: "unset",
        borderRadius: theme.shape.borderRadius,
        // Match the app's custom focus ring instead of MUI's gray focus background
        "&.Mui-focusVisible": {
          backgroundColor: "transparent",
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
        // Remove heading bottom margin so the title and expand icon stay centered when collapsed
        "& .MuiTypography-root": {
          marginBottom: 0,
        },
      }),
      content: {
        // Remove default top and bottom margin inside the summary header
        margin: 0,
      },
      expandIconWrapper: ({ theme }) => ({
        // Match heading color
        color: theme.palette.primary.dark,
      }),
    },
  },
  MuiAccordionDetails: {
    styleOverrides: {
      root: ({ theme }) => ({
        // Align details with the header edges and add consistent spacing below the header
        padding: `${theme.spacing(3)} 0 0`,
      }),
    },
  },
};
