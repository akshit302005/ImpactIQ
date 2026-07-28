package com.impactiq.impactiq.report;

import com.impactiq.impactiq.metrics.ProjectMetrics;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
public class ProjectReport {

    private String repositoryName;

    private ProjectMetrics projectMetrics;

    private final List<AnalysisReport> reports = new ArrayList<>();

    public ProjectReport() {
    }

    public ProjectReport(String repositoryName) {
        this.repositoryName = repositoryName;
    }

    public void addReport(AnalysisReport report) {
        reports.add(report);
    }
}