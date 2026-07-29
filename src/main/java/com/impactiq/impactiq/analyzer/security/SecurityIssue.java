package com.impactiq.impactiq.analyzer.security;

public class SecurityIssue {

    private SecurityIssueType type;

    private SecuritySeverity severity;

    private String description;

    public SecurityIssue() {
    }

    public SecurityIssue(SecurityIssueType type,
                         SecuritySeverity severity,
                         String description) {

        this.type = type;
        this.severity = severity;
        this.description = description;
    }

    public SecurityIssueType getType() {
        return type;
    }

    public void setType(SecurityIssueType type) {
        this.type = type;
    }

    public SecuritySeverity getSeverity() {
        return severity;
    }

    public void setSeverity(SecuritySeverity severity) {
        this.severity = severity;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}