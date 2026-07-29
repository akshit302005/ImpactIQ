package com.impactiq.impactiq.report;

import com.impactiq.impactiq.analysis.project.ProjectAnalysisReport;
import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.analyzer.security.SecurityReport;
import com.impactiq.impactiq.analyzer.smell.SmellReport;
import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.RuleResult;

import java.util.List;

public class AnalysisReport {

    private ParsedClass parsedClass;
    private List<RuleResult> ruleResults;
    private ProjectAnalysisReport projectAnalysisReport;
    private ComplexityReport complexityReport;
    private SmellReport smellReport;
    private SecurityReport securityReport;

    public AnalysisReport() {
    }

    public AnalysisReport(ParsedClass parsedClass,
                          List<RuleResult> ruleResults) {
        this.parsedClass = parsedClass;
        this.ruleResults = ruleResults;
    }

    public ParsedClass getParsedClass() {
        return parsedClass;
    }

    public void setParsedClass(ParsedClass parsedClass) {
        this.parsedClass = parsedClass;
    }

    public List<RuleResult> getRuleResults() {
        return ruleResults;
    }

    public void setRuleResults(List<RuleResult> ruleResults) {
        this.ruleResults = ruleResults;
    }

    public ProjectAnalysisReport getProjectAnalysisReport() {
        return projectAnalysisReport;
    }

    public void setProjectAnalysisReport(ProjectAnalysisReport projectAnalysisReport) {
        this.projectAnalysisReport = projectAnalysisReport;
    }

    public ComplexityReport getComplexityReport() {
        return complexityReport;
    }

    public void setComplexityReport(ComplexityReport complexityReport) {
        this.complexityReport = complexityReport;
    }

    public SmellReport getSmellReport() {
        return smellReport;
    }

    public void setSmellReport(SmellReport smellReport) {
        this.smellReport = smellReport;
    }

    public SecurityReport getSecurityReport() {
        return securityReport;
    }

    public void setSecurityReport(SecurityReport securityReport) {
        this.securityReport = securityReport;
    }
}