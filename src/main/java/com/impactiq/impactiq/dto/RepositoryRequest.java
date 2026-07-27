package com.impactiq.impactiq.dto;

import lombok.Getter;

@Getter
public class RepositoryRequest {

    private String repositoryUrl;

    public RepositoryRequest() {
    }

    public RepositoryRequest(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }

    public void setRepositoryUrl(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }
}