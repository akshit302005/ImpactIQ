package com.impactiq.impactiq.controller;

import com.impactiq.impactiq.ai.AIReview;
import com.impactiq.impactiq.ai.AIReviewService;
import com.impactiq.impactiq.analysis.dependency.Dependency;
import com.impactiq.impactiq.analysis.dependency.DependencyReport;
import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.analyzer.security.SecurityReport;
import com.impactiq.impactiq.analyzer.smell.SmellReport;
import com.impactiq.impactiq.dto.RepositoryRequest;
import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import com.impactiq.impactiq.ruleengine.RuleResult;
import com.impactiq.impactiq.service.RepositoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/repository")
@CrossOrigin(origins = "*")
public class RepositoryController {

    private final RepositoryService repositoryService;
    private final AIReviewService aiReviewService;

    public RepositoryController(
            RepositoryService repositoryService,
            AIReviewService aiReviewService) {
        this.repositoryService = repositoryService;
        this.aiReviewService = aiReviewService;
    }

    /**
     * Analyze Repository
     */
    @PostMapping("/analyze")
    public ResponseEntity<ProjectReport> analyzeRepository(
            @RequestBody RepositoryRequest request) {

        ProjectReport report =
                repositoryService.analyzeRepository(
                        request.getRepositoryUrl());

        return ResponseEntity.ok(report);
    }

    /**
     * On-Demand Spring AI Review (Ollama)
     */
    @PostMapping("/classes/{className}/ai-review")
    public ResponseEntity<?> generateAiReview(@PathVariable String className) {

        AnalysisReport report = repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        AIReview review = aiReviewService.review(className, report);
        return ResponseEntity.ok(review);
    }

    public record HotspotItem(
            String className,
            int complexityScore,
            String complexityLevel,
            int securityIssues,
            int codeSmells,
            int failedRules,
            int dependencies,
            int riskScore,
            Object impactReport
    ) {}

    /**
     * Project-wide Hotspots & Risk Leaderboard
     */
    @GetMapping("/hotspots")
    public ResponseEntity<?> getProjectHotspots() {

        ProjectReport projectReport = repositoryService.getLatestProjectReport();

        if (projectReport == null) {
            return ResponseEntity.badRequest()
                    .body("Analyze a repository first.");
        }

        List<String> classNames = repositoryService.getClassNames();
        List<HotspotItem> hotspots = new ArrayList<>();

        int totalSecurityIssues = 0;
        int totalCodeSmells = 0;
        int totalFailedRules = 0;
        int highComplexityClasses = 0;

        for (String className : classNames) {
            AnalysisReport report = repositoryService.getClassReport(className);
            if (report == null) continue;

            var projAnalysis = report.getProjectAnalysisReport();

            ComplexityReport complexity = projAnalysis != null
                    ? projAnalysis.getComplexityReport()
                    : null;
            SecurityReport security = projAnalysis != null
                    ? projAnalysis.getSecurityReport()
                    : null;
            SmellReport smell = projAnalysis != null
                    ? projAnalysis.getSmellReport()
                    : null;
            DependencyReport dependency = projAnalysis != null
                    ? projAnalysis.getDependencyReport()
                    : null;

            int complexityScore = complexity != null ? complexity.getScore() : 0;
            String complexityLevel = (complexity != null && complexity.getLevel() != null)
                    ? complexity.getLevel().name()
                    : "LOW";

            int securityCount = (security != null && security.getIssues() != null)
                    ? security.getIssues().size()
                    : 0;
            int smellCount = (smell != null && smell.getSmells() != null)
                    ? smell.getSmells().size()
                    : 0;
            int dependencyCount = dependency != null
                    ? dependency.getTotalDependencies()
                    : 0;

            int failedRules = 0;
            if (report.getRuleResults() != null) {
                for (RuleResult rule : report.getRuleResults()) {
                    if (rule != null && !rule.isPassed()) {
                        failedRules++;
                    }
                }
            }

            int riskScore = complexityScore
                    + (securityCount * 25)
                    + (smellCount * 10)
                    + (failedRules * 15);

            totalSecurityIssues += securityCount;
            totalCodeSmells += smellCount;
            totalFailedRules += failedRules;
            if ("HIGH".equalsIgnoreCase(complexityLevel)
                    || "CRITICAL".equalsIgnoreCase(complexityLevel)) {
                highComplexityClasses++;
            }

            Object impact = projAnalysis != null ? projAnalysis.getImpactReport() : null;

            hotspots.add(new HotspotItem(
                    className,
                    complexityScore,
                    complexityLevel,
                    securityCount,
                    smellCount,
                    failedRules,
                    dependencyCount,
                    riskScore,
                    impact
            ));
        }

        hotspots.sort((a, b) -> Integer.compare(b.riskScore(), a.riskScore()));

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalClasses", classNames.size());
        summary.put("totalSecurityIssues", totalSecurityIssues);
        summary.put("totalCodeSmells", totalCodeSmells);
        summary.put("totalFailedRules", totalFailedRules);
        summary.put("highComplexityClasses", highComplexityClasses);

        Map<String, Object> response = new HashMap<>();
        response.put("summary", summary);
        response.put("hotspots", hotspots);

        return ResponseEntity.ok(response);
    }

    /**
     * Project Summary
     */
    @GetMapping("/summary")
    public ResponseEntity<?> getSummary() {

        ProjectReport report = repositoryService.getLatestProjectReport();

        if (report == null) {
            return ResponseEntity.badRequest()
                    .body("Analyze a repository first.");
        }

        return ResponseEntity.ok(report.getProjectMetrics());
    }

    /**
     * Project-wide Dependency Graph
     */
    @GetMapping("/dependencies")
    public ResponseEntity<?> getProjectDependencies() {

        ProjectReport projectReport = repositoryService.getLatestProjectReport();

        if (projectReport == null) {
            return ResponseEntity.badRequest()
                    .body("Analyze a repository first.");
        }

        List<String> classNames = repositoryService.getClassNames();
        List<Dependency> allDependencies = new ArrayList<>();

        for (String className : classNames) {
            AnalysisReport report = repositoryService.getClassReport(className);
            if (report != null && report.getProjectAnalysisReport() != null) {
                DependencyReport depReport =
                        report.getProjectAnalysisReport().getDependencyReport();
                if (depReport != null && depReport.getDependencies() != null) {
                    allDependencies.addAll(depReport.getDependencies());
                }
            }
        }

        Map<String, Object> graph = new HashMap<>();
        graph.put("nodes", classNames);
        graph.put("edges", allDependencies);

        return ResponseEntity.ok(graph);
    }

    /**
     * List of Classes
     */
    @GetMapping("/classes")
    public ResponseEntity<List<String>> getClasses() {

        return ResponseEntity.ok(
                repositoryService.getClassNames()
        );
    }

    /**
     * Complete Analysis of a Class
     */
    @GetMapping("/classes/{className}")
    public ResponseEntity<?> getClassReport(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(report);
    }

    /**
     * Complexity
     */
    @GetMapping("/classes/{className}/complexity")
    public ResponseEntity<?> getComplexity(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                report.getProjectAnalysisReport()
                        .getComplexityReport()
        );
    }

    /**
     * Security
     */
    @GetMapping("/classes/{className}/security")
    public ResponseEntity<?> getSecurity(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                report.getProjectAnalysisReport()
                        .getSecurityReport()
        );
    }

    /**
     * Code Smells
     */
    @GetMapping("/classes/{className}/smells")
    public ResponseEntity<?> getSmells(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                report.getProjectAnalysisReport()
                        .getSmellReport()
        );
    }

    /**
     * Dependencies
     */
    @GetMapping("/classes/{className}/dependencies")
    public ResponseEntity<?> getDependencies(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                report.getProjectAnalysisReport()
                        .getDependencyReport()
        );
    }

    /**
     * Impact
     */
    @GetMapping("/classes/{className}/impact")
    public ResponseEntity<?> getImpact(
            @PathVariable String className) {

        AnalysisReport report =
                repositoryService.getClassReport(className);

        if (report == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                report.getProjectAnalysisReport()
                        .getImpactReport()
        );
    }
}