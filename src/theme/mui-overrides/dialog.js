export const dialogTheme = {
  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        gap: theme.spacing(3), // 12px vertical spacing between dialog sections
        padding: theme.spacing(6), // 24px inner card padding
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)", // Matches .surface for cards
        maxWidth: 400, // Overrides MUI's default 600px
        width: "100%",
        margin: theme.spacing(4),

        // Pin close button to top-right corner
        "& .popup-close": {
          position: "absolute",
          top: theme.spacing(3),
          right: theme.spacing(3),
        },
      }),
    },
  },

  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.h2,
        padding: 0, // Handled by paper
        paddingRight: theme.spacing(7), // Prevent title overlap with close button
      }),
    },
  },

  MuiDialogActions: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: 0, // Handled by paper
        marginTop: theme.spacing(2), // +8px (20px total) above buttons

        "& .MuiButton-root": {
          flex: 1, // Equal full-width buttons
        },
      }),
    },
  },
};
