package com.impactiq.impactiq.controller;

import com.impactiq.impactiq.dto.RepositoryRequest;
import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import com.impactiq.impactiq.service.RepositoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/repository")
@CrossOrigin(origins = "*")
public class RepositoryController {

    private final RepositoryService repositoryService;

    public RepositoryController(RepositoryService repositoryService) {
        this.repositoryService = repositoryService;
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