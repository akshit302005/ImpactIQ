package com.impactiq.impactiq.service;

import com.impactiq.impactiq.git.GitCloneService;
import com.impactiq.impactiq.parser.ProjectParser;
import com.impactiq.impactiq.report.ProjectReport;
import org.springframework.stereotype.Service;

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

    public ProjectReport analyzeRepository(String repositoryUrl) {

        String repositoryPath =
                gitCloneService.cloneRepository(repositoryUrl);

        latestProjectReport =
                projectParser.scanProject(repositoryPath);

        return latestProjectReport;
    }

    public ProjectReport getLatestProjectReport() {
        return latestProjectReport;
    }
}