import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import {
    Box,
    Typography,
    Paper,
    TextField,
    List,
    ListItemButton,
    ListItemText,
    Tabs,
    Tab,
    CircularProgress,
    Alert,
    Button,
    Divider,
    Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import InputAdornment from "@mui/material/InputAdornment";
import {
    getClasses,
    getClassReport,
    generateClassAiReview,
} from "../api/repositoryApi";
import {
    ComplexityView,
    IssueListView,
    DependencyView,
    ImpactView,
    AIReviewView,
    RulesView,
} from "../components/analysis/AnalysisViews";

function ClassExplorer() {
    const [classes, setClasses] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedClass, setSelectedClass] = useState(null);
    const [report, setReport] = useState(null);
    const [aiReview, setAiReview] = useState(null);
    const [loadingAi, setLoadingAi] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [loadingList, setLoadingList] = useState(true);
    const [loadingReport, setLoadingReport] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    const handleSelectClass = async (className) => {
        setSelectedClass(className);
        setAiReview(null);
        setLoadingReport(true);
        setError("");
        try {
            const data = await getClassReport(className);
            setReport(data);
        } catch (err) {
            setError(`Failed to load analysis report for ${className}.`);
            setReport(null);
        } finally {
            setLoadingReport(false);
        }
    };


    const handleGenerateAiReview = async () => {
        if (!selectedClass) return;
        setLoadingAi(true);
        setError("");
        try {
            const data = await generateClassAiReview(selectedClass);
            setAiReview(data);
        } catch (err) {
            setError(
                "Failed to generate AI review. Make sure Ollama is running locally."
            );
        } finally {
            setLoadingAi(false);
        }
    };

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const data = await getClasses();
                setClasses(data || []);
                if (data && data.length > 0) {
                    const targetClass = location.state?.selectedClass;
                    const targetTab = location.state?.activeTab;

                    if (typeof targetTab === "number") {
                        setActiveTab(targetTab);
                    }

                    if (targetClass && data.includes(targetClass)) {
                        handleSelectClass(targetClass);
                    } else {
                        handleSelectClass(data[0]);
                    }
                }
            } catch (err) {
                setError(
                    "Unable to load classes. Make sure the Spring Boot backend is running."
                );
            } finally {
                setLoadingList(false);
            }
        };

        fetchClasses();
    }, [location.state]);

    const filteredClasses = classes.filter((name) =>
        name.toLowerCase().includes(search.toLowerCase())
    );

    if (loadingList) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (classes.length === 0) {
        return (
            <Box>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Class Explorer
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
                        No Classes Found
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Analyze a GitHub Java repository first to inspect individual classes.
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

    const projectReport = report?.projectAnalysisReport || {};
    const securityCount = (projectReport.securityReport || report?.securityReport)?.issues?.length || 0;
    const smellCount = (projectReport.smellReport || report?.smellReport)?.smells?.length || 0;
    const depCount = projectReport.dependencyReport?.totalDependencies || 0;
    const failedRuleCount = (report?.ruleResults || []).filter((r) => r && !r.isPassed).length;

    const tabs = [
        {
            label: "Complexity",
            render: () => (
                <ComplexityView
                    report={projectReport.complexityReport || report?.complexityReport}
                />
            ),
        },
        {
            label: "Security",
            render: () => (
                <IssueListView
                    report={projectReport.securityReport || report?.securityReport}
                    variant="security"
                />
            ),
        },
        {
            label: "Code Smells",
            render: () => (
                <IssueListView
                    report={projectReport.smellReport || report?.smellReport}
                    variant="smell"
                />
            ),
        },
        {
            label: "Dependencies",
            render: () => (
                <DependencyView report={projectReport.dependencyReport} />
            ),
        },
        {
            label: "Impact",
            render: () => <ImpactView report={projectReport.impactReport} />,
        },
        {
            label: "AI Review",
            render: () => (
                <Box>
                    <Button
                        variant="contained"
                        onClick={handleGenerateAiReview}
                        disabled={loadingAi}
                        sx={{ textTransform: "none", fontWeight: "bold", mb: 3 }}
                    >
                        {loadingAi ? "Analyzing with Ollama..." : "Generate AI Review"}
                    </Button>
                    <AIReviewView review={aiReview || projectReport.aiReview} />
                </Box>
            ),
        },
        {
            label: "Rules",
            render: () => <RulesView results={report?.ruleResults} />,
        },
    ];

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Class Explorer
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Inspect complexity, security issues, code smells, dependencies, and impact per class.
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "300px 1fr" },
                    gap: 3,
                    alignItems: "start",
                }}
            >
                {/* Left: Searchable Class List */}
                <Paper
                    sx={{
                        p: 2,
                        bgcolor: "background.paper",
                        border: "1px solid #1e293b",
                    }}
                >
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search classes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action" />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ mb: 2 }}
                    />

                    <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
                        {filteredClasses.length} of {classes.length} classes
                    </Typography>

                    <List
                        dense
                        sx={{
                            mt: 1,
                            pr: 1,
                            maxHeight: "65vh",
                            overflowY: "auto",
                        }}
                    >
                        {filteredClasses.map((className) => (
                            <ListItemButton
                                key={className}
                                title={className}
                                selected={selectedClass === className}
                                onClick={() => handleSelectClass(className)}
                                sx={{
                                    borderRadius: 1.5,
                                    mb: 0.5,
                                    py: 0.75,
                                    "&.Mui-selected": {
                                        bgcolor: "rgba(99,102,241,0.16)",
                                        color: "#818cf8",
                                        borderLeft: "3px solid #6366f1",
                                    },
                                }}
                            >
                                <ListItemText
                                    primary={className}
                                    primaryTypographyProps={{
                                        variant: "body2",
                                        noWrap: true,
                                        fontFamily: "monospace",
                                        fontSize: "0.82rem",
                                        fontWeight: selectedClass === className ? 600 : 400,
                                    }}
                                />
                            </ListItemButton>
                        ))}
                    </List>
                </Paper>

                {/* Right: Class Detail Panel */}
                <Paper
                    sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        border: "1px solid #1e293b",
                        minHeight: 420,
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                    >
                        <Typography variant="h6" fontWeight="bold" color="primary" noWrap>
                            {selectedClass}
                        </Typography>

                        {selectedClass && (
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<AccountTreeIcon fontSize="small" />}
                                onClick={() =>
                                    navigate("/dependencies", {
                                        state: { selectedClass },
                                    })
                                }
                                sx={{ textTransform: "none", flexShrink: 0 }}
                            >
                                View in Graph
                            </Button>
                        )}
                    </Stack>

                    <Divider sx={{ borderColor: "#1e293b", my: 2 }} />

                    <Tabs
                        value={activeTab}
                        onChange={(_, newValue) => setActiveTab(newValue)}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{ borderBottom: "1px solid #1e293b", mb: 3 }}
                    >
                        {tabs.map((tab) => (
                            <Tab
                                key={tab.label}
                                label={tab.label}
                                sx={{ textTransform: "none", fontWeight: "medium" }}
                            />
                        ))}
                    </Tabs>

                    {loadingReport ? (
                        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                            <CircularProgress size={32} />
                        </Box>
                    ) : (
                        tabs[activeTab].render()
                    )}
                </Paper>
            </Box>
        </Box>
    );
}

export default ClassExplorer;