import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Avatar,
    Stack,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import CodeIcon from "@mui/icons-material/Code";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const menuItems = [
    { title: "Dashboard", path: "/", icon: <DashboardIcon fontSize="small" /> },
    {
        title: "Repository Analysis",
        path: "/repository",
        icon: <AnalyticsIcon fontSize="small" />,
    },
    {
        title: "Hotspots",
        path: "/hotspots",
        icon: <WhatshotIcon fontSize="small" />,
    },
    {
        title: "Class Explorer",
        path: "/classes",
        icon: <CodeIcon fontSize="small" />,
    },
    {
        title: "Dependency Graph",
        path: "/dependencies",
        icon: <AccountTreeIcon fontSize="small" />,
    },
    {
        title: "Profile",
        path: "/profile",
        icon: <PersonOutlinedIcon fontSize="small" />,
    },
];

function Sidebar() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const initials = (user?.name || "IQ")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <Box
            sx={{
                width: 250,
                height: "100vh",
                bgcolor: "background.paper",
                borderRight: 1,
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                left: 0,
                top: 0,
                zIndex: 1200,
            }}
        >
            {/* Brand Header */}
            <Box sx={{ px: 3, py: 2.5 }}>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                    <Box
                        sx={{
                            width: 28,
                            height: 28,
                            borderRadius: "8px",
                            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            color: "#fff",
                            boxShadow: "0 0 16px rgba(99, 102, 241, 0.35)",
                        }}
                    >
                        IQ
                    </Box>
                    <Box>
                        <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            sx={{
                                letterSpacing: "-0.02em",
                                lineHeight: 1.1,
                                color: "text.primary",
                            }}
                        >
                            ImpactIQ
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{ color: "text.secondary", fontSize: "0.7rem" }}
                        >
                            Software Intelligence
                        </Typography>
                    </Box>
                </Stack>
            </Box>

            <Divider />

            {/* Navigation */}
            <List sx={{ px: 1.5, py: 2, flex: 1 }}>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.title}
                        component={NavLink}
                        to={item.path}
                        end={item.path === "/"}
                        sx={{
                            borderRadius: "8px",
                            mb: 0.5,
                            py: 1,
                            px: 1.5,
                            color: "text.secondary",
                            border: "1px solid transparent",
                            transition: "all 0.15s ease",
                            "&.active": {
                                bgcolor: "rgba(99, 102, 241, 0.12)",
                                color: "primary.main",
                                borderColor: "rgba(99, 102, 241, 0.3)",
                                "& .MuiListItemIcon-root": {
                                    color: "primary.main",
                                },
                            },
                            "&:hover": {
                                bgcolor: "action.hover",
                                color: "text.primary",
                            },
                        }}
                    >
                        <ListItemIcon sx={{ color: "inherit", minWidth: 34 }}>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText
                            primary={item.title}
                            primaryTypographyProps={{
                                fontSize: "0.875rem",
                                fontWeight: 500,
                            }}
                        />
                    </ListItemButton>
                ))}
            </List>

            {/* Bottom User Card */}
            <Box sx={{ p: 1.5 }}>
                <Divider sx={{ mb: 1.5 }} />
                <Box
                    onClick={() => navigate("/profile")}
                    sx={{
                        p: 1.25,
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        cursor: "pointer",
                        border: "1px solid transparent",
                        transition: "all 0.15s ease",
                        "&:hover": {
                            bgcolor: "action.hover",
                            borderColor: "divider",
                        },
                    }}
                >
                    <Avatar
                        sx={{
                            width: 34,
                            height: 34,
                            bgcolor: "rgba(99, 102, 241, 0.16)",
                            color: "primary.main",
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            border: "1px solid rgba(99, 102, 241, 0.35)",
                        }}
                    >
                        {initials}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            variant="body2"
                            fontWeight={600}
                            noWrap
                            sx={{ color: "text.primary", lineHeight: 1.2 }}
                        >
                            {user?.name || "Developer"}
                        </Typography>
                        <Typography
                            variant="caption"
                            noWrap
                            sx={{
                                color: "text.secondary",
                                display: "block",
                                fontSize: "0.72rem",
                            }}
                        >
                            {user?.role || "ImpactIQ v1.0"}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default Sidebar;