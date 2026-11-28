import {
    Box,
    Typography,
    Paper,
    Chip,
    Stack,
    Divider,
    Alert,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/Warning";
import LightbulbOutlinedIcon from "@mui/icons-material/Lightbulb";
import SecurityIcon from "@mui/icons-material/Security";
import BugReportIcon from "@mui/icons-material/BugReport";
import CancelIcon from "@mui/icons-material/Cancel";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export function getSeverityColor(level) {
    const normalized = String(level || "").toUpperCase();
    if (normalized === "CRITICAL" || normalized === "HIGH") return "error";
    if (normalized === "MEDIUM" || normalized === "MODERATE") return "warning";
    if (normalized === "LOW") return "success";
    return "default";
}

function formatEnum(value) {
    return String(value || "UNKNOWN")
        .replace(/_/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Renders SecurityReport (SecurityIssue[]) and SmellReport (CodeSmell[])
 */
export function IssueListView({ report, variant = "security" }) {
    if (!report) {
        return (
            <Alert severity="info">
                No {variant === "security" ? "security" : "code smell"} report available.
            </Alert>
        );
    }

    // Safely extract the issues/smells array from the wrapper report object
    const items = Array.isArray(report)
        ? report
        : Object.values(report).find((val) => Array.isArray(val)) || [];

    if (items.length === 0) {
        return (
            <Alert severity="success" icon={<CheckCircleOutlineIcon />}>
                No {variant === "security" ? "security issues" : "code smells"} detected in this class.
            </Alert>
        );
    }

    const Icon = variant === "security" ? SecurityIcon : BugReportIcon;

    return (
        <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary">
                Found <strong>{items.length}</strong>{" "}
                {variant === "security" ? "security issue(s)" : "code smell(s)"}
            </Typography>

            {items.map((item, idx) => (
                <Paper
                    key={idx}
                    variant="outlined"
                    sx={{
                        p: 2.5,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                        sx={{ mb: 1.5 }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Icon fontSize="small" color={getSeverityColor(item.severity)} />
                            <Typography variant="subtitle1" fontWeight="bold">
                                {formatEnum(item.type)}
                            </Typography>
                        </Stack>

                        <Chip
                            label={String(item.severity || "UNKNOWN").toUpperCase()}
                            color={getSeverityColor(item.severity)}
                            size="small"
                            sx={{ fontWeight: "bold", minWidth: 76 }}
                        />
                    </Stack>

                    <Typography variant="body2" color="text.secondary">
                        {item.description || "No description provided."}
                    </Typography>
                </Paper>
            ))}
        </Stack>
    );
}

/**
 * Renders ImpactReport (className, couplingScore, impactScore, riskLevel)
 */
export function ImpactView({ report }) {
    if (!report) {
        return (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                No impact analysis available for this class.
            </Typography>
        );
    }

    const riskColor = getSeverityColor(report.riskLevel);

    return (
        <Box>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                    gap: 2.5,
                }}
            >
                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Risk Level
                    </Typography>
                    <Box sx={{ mt: 1.5 }}>
                        <Chip
                            label={String(report.riskLevel || "UNKNOWN").toUpperCase()}
                            color={riskColor}
                            sx={{ fontWeight: "bold", fontSize: "0.9rem", px: 1 }}
                        />
                    </Box>
                </Paper>

                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Impact Score
                    </Typography>
                    <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                        {report.impactScore ?? "—"}
                    </Typography>
                </Paper>

                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Coupling Score
                    </Typography>
                    <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                        {report.couplingScore ?? "—"}
                    </Typography>
                </Paper>
            </Box>
        </Box>
    );
}

/**
 * Renders AIReview (summary, strengths, weaknesses, recommendations, riskLevel)
 */
export function AIReviewView({ review }) {
    if (!review) {
        return (
            <Paper
                variant="outlined"
                sx={{
                    p: 4,
                    textAlign: "center",
                    bgcolor: "rgba(255,255,255,0.015)",
                    borderColor: "#1e293b",
                    borderStyle: "dashed",
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    No AI review generated for this class yet. Click{" "}
                    <strong>Generate AI Review</strong> above to run a local Ollama analysis.
                </Typography>
            </Paper>
        );
    }

    const sections = [
        {
            title: "Strengths",
            items: review.strengths || [],
            icon: <CheckCircleOutlineIcon fontSize="small" color="success" />,
            borderColor: "rgba(34, 197, 94, 0.25)",
            accentColor: "#22c55e",
        },
        {
            title: "Weaknesses",
            items: review.weaknesses || [],
            icon: <WarningAmberIcon fontSize="small" color="warning" />,
            borderColor: "rgba(245, 158, 11, 0.25)",
            accentColor: "#f59e0b",
        },
        {
            title: "Recommendations",
            items: review.recommendations || [],
            icon: <LightbulbOutlinedIcon fontSize="small" color="primary" />,
            borderColor: "rgba(99, 102, 241, 0.25)",
            accentColor: "#818cf8",
        },
    ];

    return (
        <Stack spacing={3}>
            {/* Summary Header */}
            <Paper
                variant="outlined"
                sx={{
                    p: 3,
                    bgcolor: "rgba(255,255,255,0.02)",
                    borderColor: "#1e293b",
                    borderLeft: "3px solid #6366f1",
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={2}
                    flexWrap="wrap"
                    useFlexGap
                    sx={{ mb: 1.5 }}
                >
                    <Typography variant="subtitle1" fontWeight="bold">
                        Executive Summary
                    </Typography>
                    {review.riskLevel && (
                        <Chip
                            label={`Risk: ${String(review.riskLevel).toUpperCase()}`}
                            color={getSeverityColor(review.riskLevel)}
                            size="small"
                            variant="outlined"
                            sx={{ fontWeight: "bold", letterSpacing: "0.03em" }}
                        />
                    )}
                </Stack>

                <Typography
                    variant="body2"
                    sx={{ color: "#cbd5e1", lineHeight: 1.75 }}
                >
                    {review.summary || "No summary provided."}
                </Typography>
            </Paper>

            {/* Strengths / Weaknesses / Recommendations */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" },
                    gap: 2.5,
                }}
            >
                {sections.map((section) => (
                    <Paper
                        key={section.title}
                        variant="outlined"
                        sx={{
                            p: 2.5,
                            bgcolor: "rgba(255,255,255,0.02)",
                            borderColor: section.borderColor,
                            borderTop: `2px solid ${section.accentColor}`,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            sx={{ mb: 1.5 }}
                        >
                            {section.icon}
                            <Typography variant="subtitle2" fontWeight="bold">
                                {section.title}
                            </Typography>
                        </Stack>

                        <Divider sx={{ borderColor: "#1e293b", mb: 2 }} />

                        {section.items.length > 0 ? (
                            <Stack spacing={1.5}>
                                {section.items.map((point, i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: 1.25,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 5,
                                                height: 5,
                                                borderRadius: "50%",
                                                bgcolor: section.accentColor,
                                                mt: "8px",
                                                flexShrink: 0,
                                            }}
                                        />
                                        <Typography
                                            variant="body2"
                                            sx={{ color: "#cbd5e1", lineHeight: 1.6 }}
                                        >
                                            {point}
                                        </Typography>
                                    </Box>
                                ))}
                            </Stack>
                        ) : (
                            <Typography variant="body2" color="text.secondary">
                                None listed.
                            </Typography>
                        )}
                    </Paper>
                ))}
            </Box>
        </Stack>
    );
}
/**
 * Renders ComplexityReport (className, score, level, reasons)
 */
export function ComplexityView({ report }) {
    if (!report) {
        return (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                No complexity analysis available for this class.
            </Typography>
        );
    }

    const levelColor = getSeverityColor(report.level);
    const reasons = report.reasons || [];

    return (
        <Stack spacing={3}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                    gap: 2.5,
                }}
            >
                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Complexity Level
                    </Typography>
                    <Box sx={{ mt: 1.5 }}>
                        <Chip
                            label={String(report.level || "UNKNOWN").toUpperCase()}
                            color={levelColor}
                            sx={{ fontWeight: "bold", fontSize: "0.9rem", px: 1 }}
                        />
                    </Box>
                </Paper>

                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: "#1e293b",
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Complexity Score
                    </Typography>
                    <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                        {report.score ?? "—"}
                    </Typography>
                </Paper>
            </Box>

            <Paper
                variant="outlined"
                sx={{
                    p: 2.5,
                    bgcolor: "rgba(255,255,255,0.02)",
                    borderColor: "#1e293b",
                }}
            >
                <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1.5 }}>
                    Contributing Factors ({reasons.length})
                </Typography>
                <Divider sx={{ borderColor: "#1e293b", mb: 1.5 }} />

                {reasons.length > 0 ? (
                    <Stack spacing={1}>
                        {reasons.map((reason, idx) => (
                            <Typography key={idx} variant="body2" color="text.secondary">
                                • {reason}
                            </Typography>
                        ))}
                    </Stack>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        No complexity warnings recorded for this class.
                    </Typography>
                )}
            </Paper>
        </Stack>
    );
}

/**
 * Renders DependencyReport (counts + Dependency[])
 */
export function DependencyView({ report }) {
    if (!report) {
        return (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                No dependency analysis available for this class.
            </Typography>
        );
    }

    const stats = [
        { label: "Total", value: report.totalDependencies ?? 0 },
        { label: "Field", value: report.fieldDependencies ?? 0 },
        { label: "Object Creation", value: report.objectCreationDependencies ?? 0 },
        { label: "Inheritance", value: report.inheritanceDependencies ?? 0 },
        { label: "Interface", value: report.interfaceDependencies ?? 0 },
    ];

    const dependencies = report.dependencies || [];

    return (
        <Stack spacing={3}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(2, 1fr)",
                        sm: "repeat(3, 1fr)",
                        lg: "repeat(5, 1fr)",
                    },
                    gap: 2,
                }}
            >
                {stats.map((stat) => (
                    <Paper
                        key={stat.label}
                        variant="outlined"
                        sx={{
                            p: 2,
                            bgcolor: "rgba(255,255,255,0.02)",
                            borderColor: "#1e293b",
                            textAlign: "center",
                        }}
                    >
                        <Typography variant="caption" color="text.secondary">
                            {stat.label}
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" sx={{ mt: 0.5 }}>
                            {stat.value}
                        </Typography>
                    </Paper>
                ))}
            </Box>

            {dependencies.length > 0 ? (
                <Stack spacing={1.5}>
                    {dependencies.map((dep, idx) => (
                        <Paper
                            key={idx}
                            variant="outlined"
                            sx={{
                                p: 2,
                                bgcolor: "rgba(255,255,255,0.02)",
                                borderColor: "#1e293b",
                            }}
                        >
                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                justifyContent="space-between"
                                alignItems={{ xs: "flex-start", sm: "center" }}
                                spacing={1.5}
                            >
                                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                                    <Typography variant="body2" fontWeight="bold">
                                        {dep.sourceClass}
                                    </Typography>
                                    <ArrowForwardIcon fontSize="small" color="primary" />
                                    <Typography variant="body2" fontWeight="bold" color="primary.light">
                                        {dep.targetClass}
                                    </Typography>
                                </Stack>

                                <Chip
                                    label={formatEnum(dep.type)}
                                    size="small"
                                    variant="outlined"
                                    sx={{ fontWeight: "medium" }}
                                />
                            </Stack>
                        </Paper>
                    ))}
                </Stack>
            ) : (
                <Alert severity="info">No outgoing dependencies detected for this class.</Alert>
            )}
        </Stack>
    );
}

/**
 * Renders RuleResult[] (ruleName, severity, passed, message)
 */
export function RulesView({ results }) {
    if (!results || results.length === 0) {
        return (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                No rule evaluations available for this class.
            </Typography>
        );
    }

    const passedCount = results.filter((r) => r.passed).length;
    const failedCount = results.length - passedCount;

    return (
        <Stack spacing={2}>
            <Stack direction="row" spacing={1.5}>
                <Chip
                    label={`${passedCount} Passed`}
                    color="success"
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: "bold" }}
                />
                <Chip
                    label={`${failedCount} Failed`}
                    color={failedCount > 0 ? "error" : "default"}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: "bold" }}
                />
            </Stack>

            {results.map((rule, idx) => (
                <Paper
                    key={idx}
                    variant="outlined"
                    sx={{
                        p: 2.5,
                        bgcolor: "rgba(255,255,255,0.02)",
                        borderColor: rule.passed
                            ? "rgba(34, 197, 94, 0.25)"
                            : "rgba(239, 68, 68, 0.35)",
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                        sx={{ mb: 1 }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center">
                            {rule.passed ? (
                                <CheckCircleOutlineIcon fontSize="small" color="success" />
                            ) : (
                                <CancelIcon fontSize="small" color="error" />
                            )}
                            <Typography variant="subtitle1" fontWeight="bold">
                                {rule.ruleName}
                            </Typography>
                        </Stack>

                        <Stack direction="row" spacing={1}>
                            <Chip
                                label={rule.passed ? "PASSED" : "FAILED"}
                                color={rule.passed ? "success" : "error"}
                                size="small"
                                sx={{ fontWeight: "bold" }}
                            />
                            {rule.severity && (
                                <Chip
                                    label={String(rule.severity).toUpperCase()}
                                    color={getSeverityColor(rule.severity)}
                                    size="small"
                                    variant="outlined"
                                    sx={{ fontWeight: "bold" }}
                                />
                            )}
                        </Stack>
                    </Stack>

                    <Typography variant="body2" color="text.secondary">
                        {rule.message || "No details provided."}
                    </Typography>
                </Paper>
            ))}
        </Stack>
    );
}