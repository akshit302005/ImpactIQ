package com.impactiq.impactiq.service;

import com.impactiq.impactiq.git.GitCloneService;
import com.impactiq.impactiq.parser.ProjectParser;
import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RepositoryService {

    private final GitCloneService gitCloneService;
    private final ProjectParser projectParser;

    private ProjectReport latestProjectReport;

    public RepositoryService(GitCloneService gitCloneService,
                             ProjectParser projectParser) {

        this.gitCloneService = gitCloneService;
        this.projectParser = projectParser;
    }

    /**
     * Clone and analyze repository.
     */
    public ProjectReport analyzeRepository(String repositoryUrl) {

        String repositoryPath =
                gitCloneService.cloneRepository(repositoryUrl);

        latestProjectReport =
                projectParser.scanProject(repositoryPath);

        return latestProjectReport;
    }

    /**
     * Latest analyzed repository.
     */
    public ProjectReport getLatestProjectReport() {
        return latestProjectReport;
    }

    /**
     * Get all class analysis reports.
     */
    public List<AnalysisReport> getAllClassReports() {

        if (latestProjectReport == null) {
            return List.of();
        }

        return latestProjectReport.getReports();
    }

    /**
     * Get analysis report for a specific class.
     */
    public AnalysisReport getClassReport(String className) {

        if (latestProjectReport == null) {
            return null;
        }

        return latestProjectReport.getReports()
                .stream()
                .filter(report ->
                        report.getParsedClass()
                                .getClassName()
                                .equalsIgnoreCase(className))
                .findFirst()
                .orElse(null);
    }

    /**
     * Get all class names.
     */
    public List<String> getClassNames() {

        if (latestProjectReport == null) {
            return List.of();
        }

        return latestProjectReport.getReports()
                .stream()
                .map(report ->
                        report.getParsedClass().getClassName())
                .collect(Collectors.toList());
    }
}