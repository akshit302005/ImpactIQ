
import { useState } from "react";

import {
    Box,
    Typography,
    Paper,
    TextField,
    Button,
    Stack,
    Alert,
} from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import AnalyticsIcon from "@mui/icons-material/Analytics";

function RepositoryAnalysis() {
    const [repoUrl, setRepoUrl] = useState("");
    const [message, setMessage] = useState("");

    const handleAnalyze = () => {
        if (!repoUrl.trim()) {
            setMessage("Please enter a repository URL.");
            return;
        }

        if (!repoUrl.startsWith("https://github.com/")) {
            setMessage("Please enter a valid GitHub repository URL.");
            return;
        }

        setMessage("Repository URL validated. Backend integration is next!");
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
                    onChange={(e) => {
                        setRepoUrl(e.target.value);
                        setMessage("");
                    }}
                    sx={{ mb: 3 }}
                />

                <Button
                    variant="contained"
                    size="large"
                    startIcon={<AnalyticsIcon />}
                    onClick={handleAnalyze}
                    sx={{
                        px: 4,
                        py: 1.3,
                        textTransform: "none",
                        fontWeight: "bold",
                    }}
                >
                    Analyze Repository
                </Button>

                {message && (
                    <Alert severity={message.startsWith("Repository URL validated") ? "success" : "warning"} sx={{ mt: 3 }}>
                        {message}
                    </Alert>
                )}
            </Paper>
        </Box>
    );
}

export default RepositoryAnalysis;
