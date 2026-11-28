import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Avatar,
    Tooltip,
    Stack,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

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
    const navigate = useNavigate();
    const location = useLocation();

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
                bgcolor: "rgba(9, 9, 11, 0.75)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between", minHeight: 64 }}>
                <Typography
                    variant="subtitle1"
                    fontWeight={600}
                    sx={{ color: "#f4f4f5", letterSpacing: "-0.01em" }}
                >
                    {pageTitle}
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                    {/* Engine Status Pill */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 999,
                            bgcolor: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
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
                            sx={{ color: "#a1a1aa", fontWeight: 500 }}
                        >
                            Static Analysis Engine
                        </Typography>
                    </Box>

                    {/* Clickable User Avatar */}
                    <Tooltip title={user?.name ? `${user.name} · Profile` : "Profile"}>
                        <Avatar
                            onClick={() => navigate("/profile")}
                            sx={{
                                width: 34,
                                height: 34,
                                cursor: "pointer",
                                bgcolor: "rgba(99, 102, 241, 0.2)",
                                color: "#a5b4fc",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                border: "1px solid rgba(99, 102, 241, 0.4)",
                                transition: "all 0.15s ease",
                                "&:hover": {
                                    borderColor: "#818cf8",
                                    bgcolor: "rgba(99, 102, 241, 0.3)",
                                },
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