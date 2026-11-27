import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import CodeIcon from "@mui/icons-material/Code";
import SettingsIcon from "@mui/icons-material/Settings";

import { NavLink } from "react-router-dom";

const menuItems = [
    { title: "Dashboard", path: "/", icon: <DashboardIcon /> },
    { title: "Repository Analysis", path: "/repository", icon: <AnalyticsIcon /> },
];

function Sidebar() {
    return (
        <Box
            sx={{
                width: 250,
                height: "100vh",
                bgcolor: "#111827",
                borderRight: "1px solid #1e293b",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                left: 0,
                top: 0,
            }}
        >
            <Box sx={{ p: 3 }}>
                <Typography variant="h5" fontWeight="bold" color="primary">
                    ImpactIQ
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    Software Intelligence Platform
                </Typography>
            </Box>

            <Divider sx={{ borderColor: "#1e293b" }} />

            <List sx={{ px: 2, py: 2 }}>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.title}
                        component={NavLink}
                        to={item.path}
                        sx={{
                            borderRadius: 2,
                            mb: 1,
                            color: "text.secondary",
                            "&.active": {
                                bgcolor: "rgba(99,102,241,0.15)",
                                color: "#818cf8",
                            },
                            "&:hover": {
                                bgcolor: "rgba(99,102,241,0.1)",
                            },
                        }}
                    >
                        <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.title} />
                    </ListItemButton>
                ))}
            </List>

            <Box sx={{ mt: "auto", p: 2 }}>
                <Divider sx={{ borderColor: "#1e293b", mb: 2 }} />
                <Typography variant="caption" color="text.secondary">
                    ImpactIQ v1.0
                </Typography>
            </Box>
        </Box>
    );
}

export default Sidebar;
