import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Button,
    Chip,
    Stack,
    Divider,
    TextField,
    IconButton,
    Autocomplete,
    FormControlLabel,
    Switch,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
} from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import RefreshIcon from "@mui/icons-material/Refresh";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { getProjectDependencies } from "../api/repositoryApi";

function formatType(type) {
    return String(type || "UNKNOWN")
        .replace(/_/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

function DependencyGraph() {
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [selectedNode, setSelectedNode] = useState(null);
    const [hoveredNode, setHoveredNode] = useState(null);
    const [typeFilter, setTypeFilter] = useState("ALL");
    const [nodeLimit, setNodeLimit] = useState(25);
    const [focusMode, setFocusMode] = useState(true);
    const [zoom, setZoom] = useState(1);
    const [loading, setLoading] = useState(true);
    const [noRepo, setNoRepo] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const fetchGraph = async () => {
            try {
                const data = await getProjectDependencies();
                setNodes(data.nodes || []);
                setEdges(data.edges || []);

                if (location.state?.selectedClass) {
                    setSelectedNode(location.state.selectedClass);
                    setFocusMode(true);
                }
            } catch (err) {
                if (err.response?.status === 400) {
                    setNoRepo(true);
                } else {
                    setError(
                        "Unable to load dependency graph. Make sure the Spring Boot backend is running."
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchGraph();
    }, [location.state]);

    const dependencyTypes = useMemo(() => {
        const unique = new Set(edges.map((e) => e.type).filter(Boolean));
        return ["ALL", ...Array.from(unique)];
    }, [edges]);

    const typeFilteredEdges = useMemo(() => {
        return edges.filter((edge) =>
            typeFilter === "ALL" ? true : edge.type === typeFilter
        );
    }, [edges, typeFilter]);

    // All unique class names for the searchable dropdown
    const allClassNames = useMemo(() => {
        const set = new Set(nodes);
        edges.forEach((e) => {
            if (e.sourceClass) set.add(e.sourceClass);
            if (e.targetClass) set.add(e.targetClass);
        });
        return Array.from(set).sort();
    }, [nodes, edges]);

    // Rank classes by total degree (incoming + outgoing edges)
    const degreeMap = useMemo(() => {
        const counts = {};
        allClassNames.forEach((n) => (counts[n] = 0));
        typeFilteredEdges.forEach((e) => {
            if (e.sourceClass) counts[e.sourceClass] = (counts[e.sourceClass] || 0) + 1;
            if (e.targetClass) counts[e.targetClass] = (counts[e.targetClass] || 0) + 1;
        });
        return counts;
    }, [allClassNames, typeFilteredEdges]);

    const outgoing = useMemo(() => {
        if (!selectedNode) return [];
        return typeFilteredEdges.filter((e) => e.sourceClass === selectedNode);
    }, [selectedNode, typeFilteredEdges]);

    const incoming = useMemo(() => {
        if (!selectedNode) return [];
        return typeFilteredEdges.filter((e) => e.targetClass === selectedNode);
    }, [selectedNode, typeFilteredEdges]);

    // Determine which nodes & edges are actually rendered
    const { visibleNodes, visibleEdges } = useMemo(() => {
        // Focus Mode: show only selected node + its direct 1-hop neighbors
        if (selectedNode && focusMode) {
            const neighborSet = new Set([selectedNode]);
            outgoing.forEach((e) => neighborSet.add(e.targetClass));
            incoming.forEach((e) => neighborSet.add(e.sourceClass));

            const focusedNodes = Array.from(neighborSet);
            const focusedEdges = typeFilteredEdges.filter(
                (e) =>
                    (e.sourceClass === selectedNode && neighborSet.has(e.targetClass)) ||
                    (e.targetClass === selectedNode && neighborSet.has(e.sourceClass))
            );

            return { visibleNodes: focusedNodes, visibleEdges: focusedEdges };
        }

        // Overview Mode: sort by degree and cap to nodeLimit
        const sorted = [...allClassNames].sort(
            (a, b) => (degreeMap[b] || 0) - (degreeMap[a] || 0)
        );

        // Filter out isolated nodes when repo is large so the canvas stays clean
        const connectedOnly =
            sorted.length > 30 ? sorted.filter((n) => (degreeMap[n] || 0) > 0) : sorted;

        const limited =
            nodeLimit === "ALL" ? connectedOnly : connectedOnly.slice(0, nodeLimit);

        const visibleSet = new Set(limited);
        if (selectedNode) visibleSet.add(selectedNode);

        const finalNodes = Array.from(visibleSet);
        const finalEdges = typeFilteredEdges.filter(
            (e) => visibleSet.has(e.sourceClass) && visibleSet.has(e.targetClass)
        );

        return { visibleNodes: finalNodes, visibleEdges: finalEdges };
    }, [
        selectedNode,
        focusMode,
        outgoing,
        incoming,
        allClassNames,
        degreeMap,
        nodeLimit,
        typeFilteredEdges,
    ]);

    // Layout: Star layout when in Focus Mode, Circular layout otherwise
    const layout = useMemo(() => {
        const size = 760;
        const center = size / 2;
        const positions = {};

        if (selectedNode && focusMode) {
            positions[selectedNode] = { x: center, y: center };
            const neighbors = visibleNodes.filter((n) => n !== selectedNode);
            const radius = Math.min(280, Math.max(150, neighbors.length * 14));

            neighbors.forEach((name, index) => {
                const angle =
                    (2 * Math.PI * index) / Math.max(1, neighbors.length) - Math.PI / 2;
                positions[name] = {
                    x: center + radius * Math.cos(angle),
                    y: center + radius * Math.sin(angle),
                };
            });
        } else {
            const radius = Math.min(300, Math.max(160, visibleNodes.length * 7));
            visibleNodes.forEach((name, index) => {
                const angle =
                    (2 * Math.PI * index) / Math.max(1, visibleNodes.length) - Math.PI / 2;
                positions[name] = {
                    x: center + radius * Math.cos(angle),
                    y: center + radius * Math.sin(angle),
                };
            });
        }

        return { size, positions };
    }, [visibleNodes, selectedNode, focusMode]);

    const connectedSet = useMemo(() => {
        if (!selectedNode) return null;
        const set = new Set([selectedNode]);
        outgoing.forEach((e) => set.add(e.targetClass));
        incoming.forEach((e) => set.add(e.sourceClass));
        return set;
    }, [selectedNode, outgoing, incoming]);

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
                    Dependency Graph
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
                        Analyze a GitHub Java repository first to visualize class dependencies.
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

    const showAllLabels = visibleNodes.length <= 35;

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Dependency Graph
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Showing <strong>{visibleNodes.length}</strong> of{" "}
                <strong>{allClassNames.length}</strong> classes. Search or click any node to
                isolate its direct dependencies.
            </Typography>

            {/* Controls Bar */}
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
                        alignItems={{ xs: "stretch", md: "center" }}
                        justifyContent="space-between"
                    >
                        {/* Searchable Class Picker */}
                        <Autocomplete
                            size="small"
                            options={allClassNames}
                            value={selectedNode}
                            onChange={(_, newValue) => setSelectedNode(newValue)}
                            sx={{ minWidth: 280 }}
                            renderInput={(params) => (
                                <TextField {...params} placeholder="Jump to class..." />
                            )}
                        />

                        {/* Node Limit Selector */}
                        <FormControl size="small" sx={{ minWidth: 160 }}>
                            <InputLabel>Visible Nodes</InputLabel>
                            <Select
                                value={nodeLimit}
                                label="Visible Nodes"
                                onChange={(e) => setNodeLimit(e.target.value)}
                                disabled={Boolean(selectedNode && focusMode)}
                            >
                                <MenuItem value={15}>Top 15 Connected</MenuItem>
                                <MenuItem value={25}>Top 25 Connected</MenuItem>
                                <MenuItem value={50}>Top 50 Connected</MenuItem>
                                <MenuItem value="ALL">All ({allClassNames.length})</MenuItem>
                            </Select>
                        </FormControl>

                        {/* Focus Mode Toggle */}
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={focusMode}
                                    onChange={(e) => setFocusMode(e.target.checked)}
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">Focus on selected</Typography>}
                        />

                        {/* Zoom & Reset */}
                        <Stack direction="row" spacing={0.5} alignItems="center">
                            <IconButton
                                size="small"
                                onClick={() =>
                                    setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))
                                }
                            >
                                <ZoomOutIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="caption" sx={{ minWidth: 42, textAlign: "center" }}>
                                {Math.round(zoom * 100)}%
                            </Typography>
                            <IconButton
                                size="small"
                                onClick={() =>
                                    setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))
                                }
                            >
                                <ZoomInIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                                size="small"
                                onClick={() => {
                                    setZoom(1);
                                    setSelectedNode(null);
                                    setTypeFilter("ALL");
                                    setNodeLimit(25);
                                }}
                            >
                                <RefreshIcon fontSize="small" />
                            </IconButton>
                        </Stack>
                    </Stack>

                    {/* Dependency Type Filters */}
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {dependencyTypes.map((type) => (
                            <Chip
                                key={type}
                                label={type === "ALL" ? "All Types" : formatType(type)}
                                size="small"
                                color={typeFilter === type ? "primary" : "default"}
                                variant={typeFilter === type ? "filled" : "outlined"}
                                onClick={() => setTypeFilter(type)}
                                sx={{ fontWeight: "medium" }}
                            />
                        ))}
                    </Stack>
                </Stack>
            </Paper>

            {/* Main Split: Graph Canvas + Node Inspector */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", lg: "1fr 340px" },
                    gap: 3,
                    alignItems: "start",
                }}
            >
                {/* SVG Graph */}
                <Paper
                    sx={{
                        p: 2,
                        bgcolor: "background.paper",
                        border: "1px solid #1e293b",
                        overflow: "auto",
                        height: 620,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    {visibleNodes.length === 0 ? (
                        <Typography color="text.secondary">
                            No dependencies found for the current filter.
                        </Typography>
                    ) : (
                        <svg
                            width={layout.size * zoom}
                            height={layout.size * zoom}
                            viewBox={`0 0 ${layout.size} ${layout.size}`}
                            style={{ display: "block" }}
                        >
                            <defs>
                                <marker
                                    id="arrow-default"
                                    viewBox="0 0 10 10"
                                    refX="18"
                                    refY="5"
                                    markerWidth="6"
                                    markerHeight="6"
                                    orient="auto-start-reverse"
                                >
                                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                                </marker>
                                <marker
                                    id="arrow-out"
                                    viewBox="0 0 10 10"
                                    refX="18"
                                    refY="5"
                                    markerWidth="6"
                                    markerHeight="6"
                                    orient="auto-start-reverse"
                                >
                                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#818cf8" />
                                </marker>
                                <marker
                                    id="arrow-in"
                                    viewBox="0 0 10 10"
                                    refX="18"
                                    refY="5"
                                    markerWidth="6"
                                    markerHeight="6"
                                    orient="auto-start-reverse"
                                >
                                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
                                </marker>
                            </defs>

                            {/* Edges */}
                            {visibleEdges.map((edge, idx) => {
                                const src = layout.positions[edge.sourceClass];
                                const tgt = layout.positions[edge.targetClass];
                                if (!src || !tgt) return null;

                                const isOutgoing = selectedNode && edge.sourceClass === selectedNode;
                                const isIncoming = selectedNode && edge.targetClass === selectedNode;
                                const isDimmed = selectedNode && !isOutgoing && !isIncoming;

                                const stroke = isOutgoing
                                    ? "#818cf8"
                                    : isIncoming
                                        ? "#34d399"
                                        : "#334155";

                                const marker = isOutgoing
                                    ? "url(#arrow-out)"
                                    : isIncoming
                                        ? "url(#arrow-in)"
                                        : "url(#arrow-default)";

                                return (
                                    <line
                                        key={idx}
                                        x1={src.x}
                                        y1={src.y}
                                        x2={tgt.x}
                                        y2={tgt.y}
                                        stroke={stroke}
                                        strokeWidth={isOutgoing || isIncoming ? 2 : 1}
                                        strokeOpacity={isDimmed ? 0.12 : 0.75}
                                        markerEnd={marker}
                                    />
                                );
                            })}

                            {/* Nodes */}
                            {visibleNodes.map((name) => {
                                const pos = layout.positions[name];
                                const isSelected = selectedNode === name;
                                const isHovered = hoveredNode === name;
                                const isConnected = connectedSet ? connectedSet.has(name) : true;
                                const showLabel = showAllLabels || isSelected || isHovered;

                                return (
                                    <g
                                        key={name}
                                        transform={`translate(${pos.x}, ${pos.y})`}
                                        style={{
                                            cursor: "pointer",
                                            opacity: isConnected ? 1 : 0.2,
                                        }}
                                        onMouseEnter={() => setHoveredNode(name)}
                                        onMouseLeave={() => setHoveredNode(null)}
                                        onClick={() =>
                                            setSelectedNode((prev) => (prev === name ? null : name))
                                        }
                                    >
                                        <circle
                                            r={isSelected ? 12 : isHovered ? 9 : 7}
                                            fill={isSelected ? "#6366f1" : "#1e293b"}
                                            stroke={isSelected ? "#c7d2fe" : "#6366f1"}
                                            strokeWidth={isSelected ? 2.5 : 1.5}
                                        />
                                        {showLabel && (
                                            <text
                                                y={-14}
                                                textAnchor="middle"
                                                fill={isSelected || isHovered ? "#ffffff" : "#cbd5e1"}
                                                fontSize={isSelected ? "12" : "10"}
                                                fontWeight={isSelected || isHovered ? "bold" : "normal"}
                                            >
                                                {name}
                                            </text>
                                        )}
                                    </g>
                                );
                            })}
                        </svg>
                    )}
                </Paper>

                {/* Right: Node Inspector */}
                <Paper
                    sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        border: "1px solid #1e293b",
                        maxHeight: 620,
                        overflowY: "auto",
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" fontWeight="bold" noWrap>
                            {selectedNode || "Graph Summary"}
                        </Typography>
                        {selectedNode && (
                            <Button
                                size="small"
                                onClick={() => setSelectedNode(null)}
                                sx={{ textTransform: "none" }}
                            >
                                Clear
                            </Button>
                        )}
                    </Stack>
                    <Divider sx={{ borderColor: "#1e293b", my: 2 }} />

                    {!selectedNode ? (
                        <Stack spacing={2}>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="body2" color="text.secondary">
                                    Total Classes
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                    {allClassNames.length}
                                </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="body2" color="text.secondary">
                                    Visible Nodes
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                    {visibleNodes.length}
                                </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="body2" color="text.secondary">
                                    Visible Edges
                                </Typography>
                                <Typography variant="body2" fontWeight="bold">
                                    {visibleEdges.length}
                                </Typography>
                            </Stack>
                            <Divider sx={{ borderColor: "#1e293b" }} />
                            <Typography variant="caption" color="text.secondary">
                                Use <strong>Jump to class</strong> or click any node to open Focus
                                Mode and inspect its direct outgoing dependencies (indigo) and
                                incoming dependents (emerald).
                            </Typography>
                        </Stack>
                    ) : (
                        <Stack spacing={3}>
                            <Button
                                variant="outlined"
                                size="small"
                                fullWidth
                                endIcon={<OpenInNewIcon fontSize="small" />}
                                onClick={() =>
                                    navigate("/classes", {
                                        state: { selectedClass: selectedNode, activeTab: 0 },
                                    })
                                }
                                sx={{ textTransform: "none", fontWeight: "medium" }}
                            >
                                Inspect in Class Explorer
                            </Button>

                            <Box>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight="bold"
                                    sx={{ color: "#818cf8", mb: 1 }}
                                >
                                    Depends On ({outgoing.length})
                                </Typography>
                                {outgoing.length > 0 ? (
                                    <Stack spacing={1}>
                                        {outgoing.map((e, i) => (
                                            <Stack
                                                key={i}
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                onClick={() => setSelectedNode(e.targetClass)}
                                                sx={{
                                                    p: 1.2,
                                                    borderRadius: 1,
                                                    bgcolor: "rgba(255,255,255,0.02)",
                                                    border: "1px solid #1e293b",
                                                    cursor: "pointer",
                                                    "&:hover": { borderColor: "#6366f1" },
                                                }}
                                            >
                                                <Typography variant="body2" noWrap>
                                                    {e.targetClass}
                                                </Typography>
                                                <Chip
                                                    label={formatType(e.type)}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </Stack>
                                        ))}
                                    </Stack>
                                ) : (
                                    <Typography variant="caption" color="text.secondary">
                                        No outgoing dependencies.
                                    </Typography>
                                )}
                            </Box>

                            <Box>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight="bold"
                                    sx={{ color: "#34d399", mb: 1 }}
                                >
                                    Used By ({incoming.length})
                                </Typography>
                                {incoming.length > 0 ? (
                                    <Stack spacing={1}>
                                        {incoming.map((e, i) => (
                                            <Stack
                                                key={i}
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                onClick={() => setSelectedNode(e.sourceClass)}
                                                sx={{
                                                    p: 1.2,
                                                    borderRadius: 1,
                                                    bgcolor: "rgba(255,255,255,0.02)",
                                                    border: "1px solid #1e293b",
                                                    cursor: "pointer",
                                                    "&:hover": { borderColor: "#34d399" },
                                                }}
                                            >
                                                <Typography variant="body2" noWrap>
                                                    {e.sourceClass}
                                                </Typography>
                                                <Chip
                                                    label={formatType(e.type)}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </Stack>
                                        ))}
                                    </Stack>
                                ) : (
                                    <Typography variant="caption" color="text.secondary">
                                        No incoming dependents.
                                    </Typography>
                                )}
                            </Box>
                        </Stack>
                    )}
                </Paper>
            </Box>
        </Box>
    );
}

export default DependencyGraph;