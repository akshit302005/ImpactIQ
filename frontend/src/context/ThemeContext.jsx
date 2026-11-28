import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const ColorModeContext = createContext({
    mode: "dark",
    toggleColorMode: () => {},
});

export function useColorMode() {
    return useContext(ColorModeContext);
}

export function ThemeContextProvider({ children }) {
    const [mode, setMode] = useState(
        () => localStorage.getItem("impactiq_theme") || "dark"
    );

    useEffect(() => {
        localStorage.setItem("impactiq_theme", mode);
        document.documentElement.setAttribute("data-theme", mode);
    }, [mode]);

    const toggleColorMode = () => {
        setMode((prev) => (prev === "dark" ? "light" : "dark"));
    };

    const theme = useMemo(() => {
        const isDark = mode === "dark";

        return createTheme({
            palette: {
                mode,
                background: {
                    default: isDark ? "#09090b" : "#f8fafc",
                    paper: isDark ? "#111114" : "#ffffff",
                },
                primary: {
                    main: isDark ? "#6366f1" : "#4f46e5",
                    light: "#818cf8",
                    dark: "#4338ca",
                },
                text: {
                    primary: isDark ? "#f4f4f5" : "#09090b",
                    secondary: isDark ? "#a1a1aa" : "#52525b",
                },
                divider: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
            },
            typography: {
                fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                h4: { fontWeight: 700, letterSpacing: "-0.025em" },
                h5: { fontWeight: 700, letterSpacing: "-0.02em" },
                h6: { fontWeight: 600, letterSpacing: "-0.015em" },
                button: { textTransform: "none", fontWeight: 600 },
            },
            shape: { borderRadius: 10 },
            components: {
                MuiPaper: {
                    styleOverrides: {
                        root: {
                            backgroundImage: "none",
                            backgroundColor: isDark ? "#111114" : "#ffffff",
                            border: isDark
                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                : "1px solid rgba(0, 0, 0, 0.08)",
                            boxShadow: isDark
                                ? "0 1px 2px rgba(0, 0, 0, 0.4)"
                                : "0 1px 3px rgba(0, 0, 0, 0.05)",
                        },
                    },
                },
                MuiButton: {
                    styleOverrides: {
                        containedPrimary: {
                            background: "linear-gradient(180deg, #6366f1 0%, #4f46e5 100%)",
                            boxShadow:
                                "0 1px 2px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.18)",
                            "&:hover": {
                                background: "linear-gradient(180deg, #7477f6 0%, #5b52eb 100%)",
                            },
                        },
                        outlined: {
                            borderColor: isDark
                                ? "rgba(255, 255, 255, 0.14)"
                                : "rgba(0, 0, 0, 0.15)",
                            color: isDark ? "#e4e4e7" : "#18181b",
                            "&:hover": {
                                borderColor: isDark
                                    ? "rgba(255, 255, 255, 0.25)"
                                    : "rgba(0, 0, 0, 0.3)",
                                backgroundColor: isDark
                                    ? "rgba(255, 255, 255, 0.04)"
                                    : "rgba(0, 0, 0, 0.03)",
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
                            "&.Mui-selected": {
                                fontWeight: 600,
                            },
                        },
                    },
                },
                MuiChip: {
                    styleOverrides: {
                        root: { fontWeight: 600, fontSize: "0.75rem", borderRadius: 6 },
                    },
                },
            },
        });
    }, [mode]);

    return (
        <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
}