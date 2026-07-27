package com.impactiq.impactiq.controller;

import com.impactiq.impactiq.dto.RepositoryRequest;
import com.impactiq.impactiq.service.RepositoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/repository")
public class RepositoryController {

    @Autowired
    private RepositoryService repositoryService;

    @PostMapping("/clone")
    public String cloneRepository(@RequestBody RepositoryRequest request) {

        return repositoryService.cloneRepository(request.getRepositoryUrl());

    }

}