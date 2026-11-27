
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#6366f1",
        },
        secondary: {
            main: "#06b6d4",
        },
        background: {
            default: "#0b1120",
            paper: "#111827",
        },
        text: {
            primary: "#f8fafc",
            secondary: "#94a3b8",
        },
    },
    typography: {
        fontFamily: "Inter, Roboto, Arial, sans-serif",
    },
    shape: {
        borderRadius: 10,
    },
});

export default theme;
