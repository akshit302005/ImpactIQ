package com.impactiq.impactiq.analyzer.security;

import java.util.ArrayList;
import java.util.List;

public class SecurityReport {

    private String className;

    private final List<SecurityIssue> issues = new ArrayList<>();

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public List<SecurityIssue> getIssues() {
        return issues;
    }

    public boolean hasIssues() {
        return !issues.isEmpty();
    }
}