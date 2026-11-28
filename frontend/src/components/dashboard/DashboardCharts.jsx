import {
    Box,
    Typography,
    Paper,
    Divider,
    Stack,
    Chip,
    useTheme,
} from "@mui/material";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

function getHealthMeta(score) {
    if (score >= 80) return { label: "Healthy", color: "#22c55e", chip: "success" };
    if (score >= 60) return { label: "Moderate", color: "#f59e0b", chip: "warning" };
    return { label: "At Risk", color: "#ef4444", chip: "error" };
}

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null;

    return (
        <Paper
            sx={{
                px: 2,
                py: 1.2,
                bgcolor: "background.paper",
                border: 1,
                borderColor: "divider",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
            }}
        >
            <Typography variant="caption" color="text.secondary" display="block">
                {label}
            </Typography>
            <Typography
                variant="subtitle2"
                fontWeight="bold"
                color="primary.main"
                sx={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
                {payload[0].value}
            </Typography>
        </Paper>
    );
}

function DashboardCharts({ metrics }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const score = Math.min(100, Math.max(0, metrics.maintainabilityScore || 0));
    const health = getHealthMeta(score);

    const gaugeData = [
        { name: "Score", value: score },
        { name: "Remaining", value: 100 - score },
    ];

    const structureData = [
        { name: "Packages", count: metrics.totalPackages || 0 },
        { name: "Interfaces", count: metrics.totalInterfaces || 0 },
        { name: "Classes", count: metrics.totalClasses || 0 },
        { name: "Fields", count: metrics.totalFields || 0 },
        { name: "Methods", count: metrics.totalMethods || 0 },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1fr 1.5fr" },
                gap: 3,
                mb: 3,
            }}
        >
            {/* Maintainability Donut Gauge */}
            <Paper
                sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        width: "100%",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold">
                        Maintainability Health
                    </Typography>
                    <Chip
                        label={health.label}
                        color={health.chip}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: "bold", flexShrink: 0 }}
                    />
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ position: "relative", width: "100%", height: 240 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={gaugeData}
                                cx="50%"
                                cy="50%"
                                innerRadius={72}
                                outerRadius={96}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                            >
                                <Cell fill={health.color} />
                                <Cell fill={isDark ? "#1e293b" : "#e2e8f0"} />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    <Box
                        sx={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            pointerEvents: "none",
                        }}
                    >
                        <Typography
                            variant="h3"
                            fontWeight="bold"
                            sx={{
                                color: health.color,
                                fontFamily: '"JetBrains Mono", monospace',
                            }}
                        >
                            {score}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            out of 100
                        </Typography>
                    </Box>
                </Box>
            </Paper>

            {/* Codebase Composition Bar Chart */}
            <Paper
                sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Typography variant="h6" fontWeight="bold">
                    Codebase Composition
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ width: "100%", height: 240 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={structureData}
                            margin={{ top: 8, right: 16, left: -12, bottom: 0 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={theme.palette.divider}
                                vertical={false}
                            />
                            <XAxis
                                dataKey="name"
                                stroke={theme.palette.text.secondary}
                                fontSize={12}
                                tickLine={false}
                                axisLine={{ stroke: theme.palette.divider }}
                            />
                            <YAxis
                                stroke={theme.palette.text.secondary}
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                allowDecimals={false}
                            />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{
                                    fill: isDark
                                        ? "rgba(99, 102, 241, 0.08)"
                                        : "rgba(79, 70, 229, 0.06)",
                                }}
                            />
                            <Bar
                                dataKey="count"
                                fill={theme.palette.primary.main}
                                radius={[6, 6, 0, 0]}
                                maxBarSize={48}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </Paper>
        </Box>
    );
}

export default DashboardCharts;