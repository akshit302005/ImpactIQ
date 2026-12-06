package com.impactiq.impactiq.service;

import com.impactiq.impactiq.git.GitCloneService;
import com.impactiq.impactiq.parser.ProjectParser;
import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class RepositoryService {

    private final GitCloneService gitCloneService;
    private final ProjectParser projectParser;

    private final Map<String, ProjectReport> userReports = new ConcurrentHashMap<>();

    public RepositoryService(GitCloneService gitCloneService,
                             ProjectParser projectParser) {

        this.gitCloneService = gitCloneService;
        this.projectParser = projectParser;
    }

    private String currentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getName())) {
            return "anonymous";
        }
        return auth.getName();
    }

    /**
     * Clone and analyze repository for the logged-in user.
     */
    public ProjectReport analyzeRepository(String repositoryUrl) {

        String repositoryPath =
                gitCloneService.cloneRepository(repositoryUrl);

        ProjectReport report =
                projectParser.scanProject(repositoryPath);

        userReports.put(currentUser(), report);

        return report;
    }

    /**
     * Latest analyzed repository for the logged-in user.
     */
    public ProjectReport getLatestProjectReport() {
        return userReports.get(currentUser());
    }

    /**
     * Get all class analysis reports for the logged-in user.
     */
    public List<AnalysisReport> getAllClassReports() {

        ProjectReport report = getLatestProjectReport();

        if (report == null) {
            return List.of();
        }

        return report.getReports();
    }

    /**
     * Get analysis report for a specific class for the logged-in user.
     */
    public AnalysisReport getClassReport(String className) {

        ProjectReport projectReport = getLatestProjectReport();

        if (projectReport == null) {
            return null;
        }

        return projectReport.getReports()
                .stream()
                .filter(report ->
                        report.getParsedClass()
                                .getClassName()
                                .equalsIgnoreCase(className))
                .findFirst()
                .orElse(null);
    }

    /**
     * Get all class names for the logged-in user.
     */
    public List<String> getClassNames() {

        ProjectReport projectReport = getLatestProjectReport();

        if (projectReport == null) {
            return List.of();
        }

        return projectReport.getReports()
                .stream()
                .map(report ->
                        report.getParsedClass().getClassName())
                .collect(Collectors.toList());
    }
}