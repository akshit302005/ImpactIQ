
import { Box, Typography, Paper } from "@mui/material";

function Dashboard() {
    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Overview
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Monitor your project's code quality and architecture.
            </Typography>

            <Paper
                sx={{
                    p: 4,
                    bgcolor: "background.paper",
                    border: "1px solid #1e293b",
                }}
            >
                <Typography variant="h6">
                    Welcome to ImpactIQ
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 1 }}>
                    Analyze your Java repositories to discover code smells,
                    security risks, complexity, and architectural dependencies.
                </Typography>
            </Paper>
        </Box>
    );
}

export default Dashboard;
