package com.impactiq.impactiq.dto;

public class RepositoryRequest {

    private String repositoryUrl;

    public RepositoryRequest() {
    }

    public RepositoryRequest(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }

    public String getRepositoryUrl() {
        return repositoryUrl;
    }

    public void setRepositoryUrl(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }
}