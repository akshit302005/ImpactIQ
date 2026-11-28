import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Paper,
    TextField,
    Button,
    Stack,
    Alert,
    CircularProgress,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import { analyzeRepository } from "../api/repositoryApi";

function RepositoryAnalysis() {
    const [repoUrl, setRepoUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleAnalyze = async () => {
        const trimmedUrl = repoUrl.trim();
        setError("");
        setSuccess("");

        if (!trimmedUrl) {
            setError("Please enter a repository URL.");
            return;
        }

        if (!trimmedUrl.startsWith("https://github.com/")) {
            setError("Please enter a valid GitHub repository URL.");
            return;
        }

        setLoading(true);
        try {
            const report = await analyzeRepository(trimmedUrl);
            console.log("Analysis Report:", report);
            setSuccess("Repository analyzed successfully! Redirecting to dashboard...");

            setTimeout(() => {
                navigate("/", { state: { report } });
            }, 1000);
        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data ||
                "Failed to analyze repository. Make sure the Spring Boot backend is running on port 8080.";
            setError(typeof errorMessage === "string" ? errorMessage : "Analysis failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Repository Analysis
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Analyze your Java repository and discover software quality issues.
            </Typography>

            <Paper
                sx={{
                    p: 4,
                    bgcolor: "background.paper",
                    border: "1px solid #1e293b",
                    maxWidth: 900,
                }}
            >
                <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                    <GitHubIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">
                        Connect GitHub Repository
                    </Typography>
                </Stack>

                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Enter the HTTPS URL of a public GitHub repository containing Java
                    source code.
                </Typography>

                <TextField
                    fullWidth
                    label="GitHub Repository URL"
                    placeholder="https://github.com/username/repository"
                    value={repoUrl}
                    disabled={loading}
                    onChange={(e) => {
                        setRepoUrl(e.target.value);
                        setError("");
                        setSuccess("");
                    }}
                    sx={{ mb: 3 }}
                />

                <Button
                    variant="contained"
                    size="large"
                    disabled={loading}
                    startIcon={
                        loading ? (
                            <CircularProgress size={20} color="inherit" />
                        ) : (
                            <AnalyticsIcon />
                        )
                    }
                    onClick={handleAnalyze}
                    sx={{
                        px: 4,
                        py: 1.3,
                        textTransform: "none",
                        fontWeight: "bold",
                    }}
                >
                    {loading ? "Analyzing Repository..." : "Analyze Repository"}
                </Button>

                {error && (
                    <Alert severity="error" sx={{ mt: 3 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mt: 3 }}>
                        {success}
                    </Alert>
                )}
            </Paper>
        </Box>
    );
}

export default RepositoryAnalysis;