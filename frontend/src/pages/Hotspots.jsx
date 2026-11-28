import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Button,
    Chip,
    Stack,
    TextField,
    InputAdornment,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { getProjectHotspots } from "../api/repositoryApi";

function getLevelColor(level) {
    const normalized = String(level || "").toUpperCase();
    if (normalized === "CRITICAL" || normalized === "HIGH") return "error";
    if (normalized === "MEDIUM") return "warning";
    return "success";
}

function getRiskColor(score) {
    if (score >= 50) return "error";
    if (score >= 20) return "warning";
    return "success";
}

function SummaryCard({ label, value, accent }) {
    return (
        <Paper
            sx={{
                p: 2.5,
                bgcolor: "background.paper",
                border: "1px solid #1e293b",
            }}
        >
            <Typography variant="body2" color="text.secondary" fontWeight="medium">
                {label}
            </Typography>
            <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ mt: 1, color: accent || "text.primary" }}
            >
                {value}
            </Typography>
        </Paper>
    );
}

function Hotspots() {
    const [summary, setSummary] = useState(null);
    const [hotspots, setHotspots] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("riskScore");
    const [loading, setLoading] = useState(true);
    const [noRepo, setNoRepo] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHotspots = async () => {
            try {
                const data = await getProjectHotspots();
                setSummary(data.summary || {});
                setHotspots(data.hotspots || []);
            } catch (err) {
                if (err.response?.status === 400) {
                    setNoRepo(true);
                } else {
                    setError(
                        "Unable to load hotspots. Make sure the Spring Boot backend is running."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchHotspots();
    }, []);

    const filteredRows = useMemo(() => {
        const query = search.trim().toLowerCase();

        return hotspots
            .filter((row) => {
                if (query && !row.className.toLowerCase().includes(query)) return false;
                if (filter === "SECURITY") return row.securityIssues > 0;
                if (filter === "SMELLS") return row.codeSmells > 0;
                if (filter === "RULES") return row.failedRules > 0;
                if (filter === "COMPLEXITY") {
                    const lvl = String(row.complexityLevel || "").toUpperCase();
                    return lvl === "HIGH" || lvl === "CRITICAL";
                }
                return true;
            })
            .sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));
    }, [hotspots, search, filter, sortBy]);

    const openInExplorer = (className, tabIndex = 0) => {
        navigate("/classes", {
            state: { selectedClass: className, activeTab: tabIndex },
        });
    };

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
                    Hotspots & Risk Leaderboard
                </Typography>
                <Paper
                    sx={{
                        p: 5,
                        mt: 3,
                        bgcolor: "background.paper",
                        border: "1px solid #1e293b",
                        maxWidth: 700,
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                        No Repository Analyzed Yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Analyze a GitHub Java repository first to rank high-risk classes,
                        security vulnerabilities, and code smells.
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

    const filterChips = [
        { key: "ALL", label: `All Classes (${hotspots.length})` },
        { key: "SECURITY", label: "Has Security Issues" },
        { key: "SMELLS", label: "Has Code Smells" },
        { key: "COMPLEXITY", label: "High Complexity" },
        { key: "RULES", label: "Failed Rules" },
    ];

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Hotspots & Risk Leaderboard
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Classes ranked by combined complexity, security findings, code smells,
                and rule violations. Click any class to inspect it.
            </Typography>

            {/* Project-wide Risk KPIs */}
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
                <SummaryCard
                    label="Total Security Issues"
                    value={summary?.totalSecurityIssues ?? 0}
                    accent={
                        (summary?.totalSecurityIssues ?? 0) > 0 ? "#ef4444" : "#22c55e"
                    }
                />
                <SummaryCard
                    label="Total Code Smells"
                    value={summary?.totalCodeSmells ?? 0}
                    accent={(summary?.totalCodeSmells ?? 0) > 0 ? "#f59e0b" : "#22c55e"}
                />
                <SummaryCard
                    label="Failed Rules"
                    value={summary?.totalFailedRules ?? 0}
                    accent={(summary?.totalFailedRules ?? 0) > 0 ? "#ef4444" : "#22c55e"}
                />
                <SummaryCard
                    label="High Complexity Classes"
                    value={summary?.highComplexityClasses ?? 0}
                    accent={
                        (summary?.highComplexityClasses ?? 0) > 0 ? "#f59e0b" : "#22c55e"
                    }
                />
            </Box>

            {/* Filters & Sort Bar */}
            <Paper
                sx={{
                    p: 2,
                    mb: 3,
                    bgcolor: "background.paper",
                    border: "1px solid #1e293b",
                }}
            >
                <Stack spacing={2}>
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        justifyContent="space-between"
                        alignItems={{ xs: "stretch", md: "center" }}
                    >
                        <TextField
                            size="small"
                            placeholder="Filter by class name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            sx={{ minWidth: 260 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon fontSize="small" color="action" />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <FormControl size="small" sx={{ minWidth: 200 }}>
                            <InputLabel>Sort By</InputLabel>
                            <Select
                                value={sortBy}
                                label="Sort By"
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <MenuItem value="riskScore">Overall Risk Score</MenuItem>
                                <MenuItem value="complexityScore">Complexity Score</MenuItem>
                                <MenuItem value="securityIssues">Security Issues</MenuItem>
                                <MenuItem value="codeSmells">Code Smells</MenuItem>
                                <MenuItem value="failedRules">Failed Rules</MenuItem>
                                <MenuItem value="dependencies">Dependencies</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {filterChips.map((chip) => (
                            <Chip
                                key={chip.key}
                                label={chip.label}
                                size="small"
                                color={filter === chip.key ? "primary" : "default"}
                                variant={filter === chip.key ? "filled" : "outlined"}
                                onClick={() => setFilter(chip.key)}
                                sx={{ fontWeight: "medium" }}
                            />
                        ))}
                    </Stack>
                </Stack>
            </Paper>

            {/* Leaderboard Table */}
            <TableContainer
                component={Paper}
                sx={{
                    bgcolor: "background.paper",
                    border: "1px solid #1e293b",
                }}
            >
                <Table size="medium">
                    <TableHead>
                        <TableRow sx={{ "& th": { borderColor: "#1e293b", color: "text.secondary", fontWeight: "bold" } }}>
                            <TableCell width={60}>#</TableCell>
                            <TableCell>Class</TableCell>
                            <TableCell align="center">Complexity</TableCell>
                            <TableCell align="center">Security</TableCell>
                            <TableCell align="center">Code Smells</TableCell>
                            <TableCell align="center">Failed Rules</TableCell>
                            <TableCell align="center">Dependencies</TableCell>
                            <TableCell align="center">Risk Score</TableCell>
                            <TableCell align="right">Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredRows.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center" sx={{ py: 5, borderColor: "#1e293b" }}>
                                    <Typography variant="body2" color="text.secondary">
                                        No classes match the current filter.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredRows.map((row, index) => (
                                <TableRow
                                    key={row.className}
                                    hover
                                    onClick={() => openInExplorer(row.className)}
                                    sx={{
                                        cursor: "pointer",
                                        "& td": { borderColor: "#1e293b" },
                                        "&:hover": { bgcolor: "rgba(99, 102, 241, 0.06)" },
                                    }}
                                >
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            {index + 1}
                                        </Typography>
                                    </TableCell>

                                    <TableCell>
                                        <Typography variant="body2" fontWeight="bold" color="primary.light">
                                            {row.className}
                                        </Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                                            <Chip
                                                label={row.complexityLevel}
                                                color={getLevelColor(row.complexityLevel)}
                                                size="small"
                                                variant="outlined"
                                                sx={{ fontWeight: "bold", fontSize: "0.7rem" }}
                                            />
                                            <Typography variant="caption" color="text.secondary">
                                                ({row.complexityScore})
                                            </Typography>
                                        </Stack>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip
                                            label={row.securityIssues}
                                            size="small"
                                            color={row.securityIssues > 0 ? "error" : "default"}
                                            variant={row.securityIssues > 0 ? "filled" : "outlined"}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openInExplorer(row.className, 1);
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip
                                            label={row.codeSmells}
                                            size="small"
                                            color={row.codeSmells > 0 ? "warning" : "default"}
                                            variant={row.codeSmells > 0 ? "filled" : "outlined"}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openInExplorer(row.className, 2);
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip
                                            label={row.failedRules}
                                            size="small"
                                            color={row.failedRules > 0 ? "error" : "default"}
                                            variant="outlined"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openInExplorer(row.className, 6);
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell align="center">
                                        <Typography variant="body2">{row.dependencies}</Typography>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Chip
                                            label={row.riskScore}
                                            size="small"
                                            color={getRiskColor(row.riskScore)}
                                            sx={{ fontWeight: "bold", minWidth: 44 }}
                                        />
                                    </TableCell>

                                    <TableCell align="right">
                                        <Button
                                            size="small"
                                            endIcon={<OpenInNewIcon fontSize="small" />}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openInExplorer(row.className);
                                            }}
                                            sx={{ textTransform: "none" }}
                                        >
                                            Inspect
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default Hotspots;