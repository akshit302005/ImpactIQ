package com.impactiq.impactiq.controller;

import com.impactiq.impactiq.dto.RepositoryRequest;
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

    @PostMapping("/analyze")
    public ResponseEntity<ProjectReport> analyzeRepository(
            @RequestBody RepositoryRequest request) {

        ProjectReport report =
                repositoryService.analyzeRepository(
                        request.getRepositoryUrl());

        return ResponseEntity.ok(report);
    }
    @GetMapping("/summary")
    public ResponseEntity<?> getSummary() {

        ProjectReport report = repositoryService.getLatestProjectReport();

        if (report == null) {
            return ResponseEntity.badRequest()
                    .body("No repository has been analyzed yet.");
        }

        return ResponseEntity.ok(report.getProjectMetrics());
    }
    @GetMapping("/classes")
    public ResponseEntity<?> getClasses() {

        ProjectReport report = repositoryService.getLatestProjectReport();

        if (report == null) {
            return ResponseEntity.badRequest()
                    .body("Analyze a repository first.");
        }

        List<String> classes = report.getReports()
                .stream()
                .map(r -> r.getParsedClass().getClassName())
                .toList();

        return ResponseEntity.ok(classes);
    }
    @GetMapping("/classes/{className}")
    public ResponseEntity<?> getClassDetails(
            @PathVariable String className) {

        ProjectReport report = repositoryService.getLatestProjectReport();

        if (report == null) {
            return ResponseEntity.badRequest()
                    .body("Analyze a repository first.");
        }

        return report.getReports()
                .stream()
                .filter(r -> r.getParsedClass()
                        .getClassName()
                        .equalsIgnoreCase(className))
                .findFirst()
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}