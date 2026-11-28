import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Paper,
    Stack,
    Avatar,
    TextField,
    Button,
    Divider,
    Alert,
    Chip,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuth } from "../context/AuthContext";

function Profile() {
    const { user, updateProfile, logout } = useAuth();
    const [name, setName] = useState(user?.name || "");
    const [role, setRole] = useState(user?.role || "");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const initials = (user?.name || "IQ")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage("");
        setError("");
        try {
            await updateProfile({ name, role });
            setMessage("Profile updated.");
        } catch {
            setError("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <Box sx={{ maxWidth: 720 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Profile
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Manage your ImpactIQ account and workspace details.
            </Typography>

            <Paper
                sx={{
                    p: 3.5,
                    bgcolor: "background.paper",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    mb: 3,
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        width: "100%",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                        <Avatar
                            sx={{
                                width: 56,
                                height: 56,
                                bgcolor: "#6366f1",
                                fontWeight: "bold",
                            }}
                        >
                            {initials}
                        </Avatar>
                        <Box>
                            <Typography variant="h6" fontWeight="bold">
                                {user?.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {user?.email}
                            </Typography>
                        </Box>
                    </Stack>

                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{ textTransform: "none", fontWeight: "bold", flexShrink: 0 }}
                    >
                        Sign Out
                    </Button>
                </Stack>

                <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 3 }} />

                {message && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        {message}
                    </Alert>
                )}
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSave}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Full Name"
                            size="small"
                            fullWidth
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <TextField
                            label="Role"
                            size="small"
                            fullWidth
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <Box>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={saving}
                                sx={{ textTransform: "none", fontWeight: "bold", px: 3 }}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </Button>
                        </Box>
                    </Stack>
                </Box>
            </Paper>

            <Paper
                sx={{
                    p: 3,
                    bgcolor: "background.paper",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
            >
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Account Details
                </Typography>
                <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 2 }} />
                <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                    <Chip
                        label={`Role: ${user?.role || "Software Engineer"}`}
                        variant="outlined"
                        size="small"
                    />
                    {user?.createdAt && (
                        <Chip
                            label={`Joined: ${new Date(user.createdAt).toLocaleDateString()}`}
                            variant="outlined"
                            size="small"
                        />
                    )}
                </Stack>
            </Paper>
        </Box>
    );
}

export default Profile;