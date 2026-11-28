import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Avatar,
    Tooltip,
    Stack,
    IconButton,
} from "@mui/material";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useColorMode } from "../context/ThemeContext";

const PAGE_TITLES = {
    "/": "Overview",
    "/repository": "Repository Analysis",
    "/hotspots": "Hotspots",
    "/classes": "Class Explorer",
    "/dependencies": "Dependency Graph",
    "/profile": "Profile",
};

function Navbar() {
    const { user } = useAuth();
    const { mode, toggleColorMode } = useColorMode();
    const navigate = useNavigate();
    const location = useLocation();

    const isDark = mode === "dark";
    const pageTitle = PAGE_TITLES[location.pathname] || "ImpactIQ";

    const initials = (user?.name || "IQ")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                ml: "250px",
                width: "calc(100% - 250px)",
                bgcolor: isDark
                    ? "rgba(9, 9, 11, 0.75)"
                    : "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(12px)",
                borderBottom: 1,
                borderColor: "divider",
                color: "text.primary",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between", minHeight: 64 }}>
                <Typography
                    variant="subtitle1"
                    fontWeight={600}
                    sx={{ letterSpacing: "-0.01em" }}
                >
                    {pageTitle}
                </Typography>

                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    {/* Engine Status Pill */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 999,
                            bgcolor: isDark
                                ? "rgba(255, 255, 255, 0.03)"
                                : "rgba(0, 0, 0, 0.03)",
                            border: 1,
                            borderColor: "divider",
                        }}
                    >
                        <Box
                            sx={{
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                bgcolor: "#22c55e",
                                boxShadow: "0 0 8px rgba(34, 197, 94, 0.6)",
                            }}
                        />
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontWeight: 500 }}
                        >
                            Static Analysis Engine
                        </Typography>
                    </Box>

                    {/* Theme Toggle */}
                    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
                        <IconButton
                            onClick={toggleColorMode}
                            size="small"
                            sx={{
                                border: 1,
                                borderColor: "divider",
                                color: "text.secondary",
                                "&:hover": { color: "text.primary" },
                            }}
                        >
                            {isDark ? (
                                <LightModeOutlinedIcon fontSize="small" />
                            ) : (
                                <DarkModeOutlinedIcon fontSize="small" />
                            )}
                        </IconButton>
                    </Tooltip>

                    {/* Clickable User Avatar */}
                    <Tooltip title={user?.name ? `${user.name} · Profile` : "Profile"}>
                        <Avatar
                            onClick={() => navigate("/profile")}
                            sx={{
                                width: 34,
                                height: 34,
                                cursor: "pointer",
                                bgcolor: isDark
                                    ? "rgba(99, 102, 241, 0.2)"
                                    : "rgba(79, 70, 229, 0.12)",
                                color: isDark ? "#a5b4fc" : "#4f46e5",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                border: "1px solid rgba(99, 102, 241, 0.4)",
                            }}
                        >
                            {initials}
                        </Avatar>
                    </Tooltip>
                </Stack>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;