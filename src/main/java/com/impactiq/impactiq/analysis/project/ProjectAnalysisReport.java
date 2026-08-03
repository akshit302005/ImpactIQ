package com.impactiq.impactiq.analysis.project;

import com.impactiq.impactiq.ai.AIReview;
import com.impactiq.impactiq.analysis.dependency.DependencyReport;
import com.impactiq.impactiq.analysis.impact.ImpactReport;
import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.analyzer.security.SecurityReport;
import com.impactiq.impactiq.analyzer.smell.SmellReport;

public class ProjectAnalysisReport {

    private String className;

    private ComplexityReport complexityReport;

    private SecurityReport securityReport;

    private SmellReport smellReport;

    private DependencyReport dependencyReport;

    private ImpactReport impactReport;

    private AIReview aiReview;

    public ProjectAnalysisReport() {
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public ComplexityReport getComplexityReport() {
        return complexityReport;
    }

    public void setComplexityReport(ComplexityReport complexityReport) {
        this.complexityReport = complexityReport;
    }

    public SecurityReport getSecurityReport() {
        return securityReport;
    }

    public void setSecurityReport(SecurityReport securityReport) {
        this.securityReport = securityReport;
    }

    public SmellReport getSmellReport() {
        return smellReport;
    }

    public void setSmellReport(SmellReport smellReport) {
        this.smellReport = smellReport;
    }

    public DependencyReport getDependencyReport() {
        return dependencyReport;
    }

    public void setDependencyReport(DependencyReport dependencyReport) {
        this.dependencyReport = dependencyReport;
    }

    public ImpactReport getImpactReport() {
        return impactReport;
    }

    public void setImpactReport(ImpactReport impactReport) {
        this.impactReport = impactReport;
    }

    @Override
    public String toString() {
        return "ProjectAnalysisReport{" +
                "className='" + className + '\'' +
                ", complexityReport=" + complexityReport +
                ", securityReport=" + securityReport +
                ", smellReport=" + smellReport +
                ", dependencyReport=" + dependencyReport +
                ", impactReport=" + impactReport +
                '}';
    }

    public AIReview getAiReview() {
        return aiReview;
    }

    public void setAiReview(AIReview aiReview) {
        this.aiReview = aiReview;
    }
}