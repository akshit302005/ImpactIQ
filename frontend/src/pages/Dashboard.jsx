import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import {
    Box,
    Typography,
    Paper,
    Button,
    CircularProgress,
    Alert,
    LinearProgress,
    Chip,
    Divider,
    Stack,
} from "@mui/material";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { getProjectSummary } from "../api/repositoryApi";

function getScoreColor(score) {
    if (score >= 80) return "success";
    if (score >= 60) return "warning";
    return "error";
}

function MetricCard({ label, value, subtext, children }) {
    return (
        <Paper
            sx={{
                p: 3,
                bgcolor: "background.paper",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
            }}
        >
            <Typography variant="body2" color="text.secondary" fontWeight="medium">
                {label}
            </Typography>

            <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ my: 1.5, fontFamily: '"JetBrains Mono", monospace' }}
            >
                {value}
            </Typography>

            {children}

            {subtext && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                    {subtext}
                </Typography>
            )}
        </Paper>
    );
}

function Dashboard() {
    const [metrics, setMetrics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [noRepo, setNoRepo] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const data = await getProjectSummary();
                setMetrics(data);
            } catch (err) {
                if (err.response?.status === 400) {
                    setNoRepo(true);
                } else {
                    setError(
                        "Unable to load project metrics. Make sure the Spring Boot backend is running on port 8080."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (noRepo) {
        return (
            <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Overview
                </Typography>

                <Paper
                    sx={{
                        p: 5,
                        mt: 3,
                        bgcolor: "background.paper",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        maxWidth: 700,
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        No Repository Analyzed Yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Connect a public GitHub Java repository to view maintainability
                        scores, class metrics, complexity, and architectural insights.
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<AnalyticsIcon />}
                        onClick={() => navigate("/repository")}
                        sx={{ textTransform: "none", fontWeight: "bold", px: 3 }}
                    >
                        Analyze a Repository
                    </Button>
                </Paper>
            </Box>
        );
    }

    if (error) {
        return <Alert severity="error">{error}</Alert>;
    }

    const scoreColor = getScoreColor(metrics.maintainabilityScore);

    return (
        <Box>
            <Stack
                direction="row"
                sx={{
                    mb: 3,
                    width: "100%",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <Box>
                    <Typography variant="h4" fontWeight="bold">
                        Overview
                    </Typography>
                    <Typography color="text.secondary">
                        Code quality and structural metrics for the latest analyzed repository.
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<AnalyticsIcon />}
                    onClick={() => navigate("/repository")}
                    sx={{ textTransform: "none", fontWeight: "bold", flexShrink: 0 }}
                >
                    Analyze Another
                </Button>
            </Stack>

            {/* Top KPI Grid */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        lg: "repeat(4, 1fr)",
                    },
                    gap: 3,
                    mb: 3,
                }}
            >
                <MetricCard
                    label="Maintainability Score"
                    value={`${metrics.maintainabilityScore} / 100`}
                >
                    <LinearProgress
                        variant="determinate"
                        value={Math.min(100, Math.max(0, metrics.maintainabilityScore))}
                        color={scoreColor}
                        sx={{ height: 8, borderRadius: 4, mt: 0.5 }}
                    />
                </MetricCard>

                <MetricCard
                    label="Total Classes"
                    value={metrics.totalClasses}
                    subtext={`${metrics.totalInterfaces} interfaces · ${metrics.totalPackages} packages`}
                />

                <MetricCard
                    label="Total Methods"
                    value={metrics.totalMethods}
                    subtext={`Avg ${metrics.averageMethodsPerClass.toFixed(1)} methods / class`}
                />

                <MetricCard
                    label="Total Fields"
                    value={metrics.totalFields}
                    subtext={`Avg ${metrics.averageFieldsPerClass.toFixed(1)} fields / class`}
                />
            </Box>

            {/* Visual Analytics */}
            <DashboardCharts metrics={metrics} />

            {/* Bottom Details Grid */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", lg: "1fr 1.5fr" },
                    gap: 3,
                }}
            >
                {/* Largest Class & Structure */}
                <Paper
                    sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Structural Highlights
                    </Typography>
                    <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 2 }} />

                    <Box
                        onClick={() => {
                            if (metrics?.largestClass) {
                                navigate("/classes", {
                                    state: { selectedClass: metrics.largestClass, activeTab: 0 },
                                });
                            }
                        }}
                        sx={{
                            mb: 3,
                            p: 1.5,
                            mx: -1.5,
                            borderRadius: 1.5,
                            border: "1px solid transparent",
                            cursor: metrics?.largestClass ? "pointer" : "default",
                            transition: "all 0.15s ease",
                            "&:hover": metrics?.largestClass
                                ? {
                                    borderColor: "#6366f1",
                                    bgcolor: "rgba(99, 102, 241, 0.06)",
                                }
                                : {},
                        }}
                    >
                        <Stack
                            direction="row"
                            sx={{ justifyContent: "space-between", alignItems: "center" }}
                        >
                            <Typography variant="body2" color="text.secondary">
                                Largest Class
                            </Typography>
                            {metrics?.largestClass && (
                                <OpenInNewIcon fontSize="small" color="primary" />
                            )}
                        </Stack>
                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            color="primary"
                            sx={{ mt: 0.5, wordBreak: "break-word" }}
                        >
                            {metrics.largestClass || "N/A"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {metrics.largestClassMethodCount} methods detected
                        </Typography>
                    </Box>

                    <Stack spacing={1.5}>
                        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                            <Typography variant="body2" color="text.secondary">
                                Packages
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                                {metrics.totalPackages}
                            </Typography>
                        </Stack>

                        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                            <Typography variant="body2" color="text.secondary">
                                Interfaces
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                                {metrics.totalInterfaces}
                            </Typography>
                        </Stack>

                        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                            <Typography variant="body2" color="text.secondary">
                                Avg Methods / Class
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                                {metrics.averageMethodsPerClass.toFixed(2)}
                            </Typography>
                        </Stack>

                        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                            <Typography variant="body2" color="text.secondary">
                                Avg Fields / Class
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                                {metrics.averageFieldsPerClass.toFixed(2)}
                            </Typography>
                        </Stack>
                    </Stack>
                </Paper>

                {/* Score Breakdown */}
                <Paper
                    sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        Maintainability Score Breakdown
                    </Typography>
                    <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 2 }} />

                    {metrics.scoreBreakdown && metrics.scoreBreakdown.length > 0 ? (
                        <Stack spacing={1.5}>
                            {metrics.scoreBreakdown.map((item, index) => (
                                <Stack
                                    key={index}
                                    direction="row"
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 1.5,
                                        bgcolor: "rgba(255, 255, 255, 0.02)",
                                        border: "1px solid rgba(255, 255, 255, 0.08)",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Typography variant="body2">{item.reason}</Typography>
                                    <Chip
                                        label={item.score > 0 ? `+${item.score}` : item.score}
                                        size="small"
                                        color={item.score < 0 ? "error" : "success"}
                                        variant="outlined"
                                        sx={{ fontWeight: "bold", minWidth: 52, flexShrink: 0 }}
                                    />
                                </Stack>
                            ))}
                        </Stack>
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            No score deductions or breakdown entries recorded.
                        </Typography>
                    )}
                </Paper>
            </Box>
        </Box>
    );
}

export default Dashboard;