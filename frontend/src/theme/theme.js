import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        background: {
            default: "#09090b", // True obsidian instead of muddy navy
            paper: "#111114",   // Elevated card surface
        },
        primary: {
            main: "#6366f1",
            light: "#818cf8",
            dark: "#4f46e5",
        },
        text: {
            primary: "#f4f4f5",
            secondary: "#a1a1aa",
        },
        divider: "rgba(255, 255, 255, 0.08)",
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
        h4: {
            fontWeight: 700,
            letterSpacing: "-0.025em",
        },
        h5: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
        },
        h6: {
            fontWeight: 600,
            letterSpacing: "-0.015em",
        },
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 10,
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    backgroundColor: "#111114",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.4)",
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                containedPrimary: {
                    background: "linear-gradient(180deg, #6366f1 0%, #4f46e5 100%)",
                    boxShadow:
                        "0 1px 2px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.18)",
                    "&:hover": {
                        background: "linear-gradient(180deg, #7477f6 0%, #5b52eb 100%)",
                    },
                },
                outlined: {
                    borderColor: "rgba(255, 255, 255, 0.12)",
                    color: "#e4e4e7",
                    "&:hover": {
                        borderColor: "rgba(255, 255, 255, 0.24)",
                        backgroundColor: "rgba(255, 255, 255, 0.04)",
                    },
                },
            },
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    minHeight: 42,
                    color: "#a1a1aa",
                    "&.Mui-selected": {
                        color: "#ffffff",
                        fontWeight: 600,
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    borderRadius: 6,
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                    "& fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.1)",
                    },
                    "&:hover fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.2)",
                    },
                },
            },
        },
    },
});

export default theme;