import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    Stack,
    Link,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";

function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Software Engineer");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await signup({ name, email, password, role });
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.error || "Could not create account.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 2,
            }}
        >
            <Paper
                sx={{
                    p: 4,
                    width: "100%",
                    maxWidth: 420,
                    bgcolor: "background.paper",
                    border: "1px solid #1e293b",
                }}
            >
                <Typography variant="h5" fontWeight="bold" color="primary" gutterBottom>
                    Create Account
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Start analyzing Java repositories with ImpactIQ.
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                    <Stack spacing={2.2}>
                        <TextField
                            label="Full Name"
                            required
                            fullWidth
                            size="small"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <TextField
                            label="Email"
                            type="email"
                            required
                            fullWidth
                            size="small"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <TextField
                            label="Role"
                            fullWidth
                            size="small"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        />
                        <TextField
                            label="Password"
                            type="password"
                            required
                            fullWidth
                            size="small"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={submitting}
                            sx={{ textTransform: "none", fontWeight: "bold", py: 1.1 }}
                        >
                            {submitting ? "Creating account..." : "Sign Up"}
                        </Button>
                    </Stack>
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    align="center"
                    sx={{ mt: 3 }}
                >
                    Already have an account?{" "}
                    <Link component={RouterLink} to="/login" underline="hover">
                        Sign in
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}

export default Signup;