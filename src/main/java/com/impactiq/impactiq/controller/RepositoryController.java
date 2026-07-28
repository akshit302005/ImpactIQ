package com.impactiq.impactiq.controller;

import com.impactiq.impactiq.dto.RepositoryRequest;
import com.impactiq.impactiq.report.ProjectReport;
import com.impactiq.impactiq.service.RepositoryService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/repository")
public class RepositoryController {

    private final RepositoryService repositoryService;

    public RepositoryController(RepositoryService repositoryService) {
        this.repositoryService = repositoryService;
    }

    @PostMapping("/analyze")
    public ProjectReport analyzeRepository(@RequestBody RepositoryRequest request) {

        return repositoryService.analyzeRepository(
                request.getRepositoryUrl());
    }
}