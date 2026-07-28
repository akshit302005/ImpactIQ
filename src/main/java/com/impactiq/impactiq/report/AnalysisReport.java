package com.impactiq.impactiq.report;

import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.RuleResult;

import java.util.List;

public class AnalysisReport {

    private ParsedClass parsedClass;
    private List<RuleResult> ruleResults;
    private ComplexityReport complexityReport;

    public AnalysisReport() {
    }

    public AnalysisReport(ParsedClass parsedClass,
                          List<RuleResult> ruleResults) {
        this.parsedClass = parsedClass;
        this.ruleResults = ruleResults;
    }

    public AnalysisReport(ParsedClass parsedClass,
                          List<RuleResult> ruleResults,
                          ComplexityReport complexityReport) {
        this.parsedClass = parsedClass;
        this.ruleResults = ruleResults;
        this.complexityReport = complexityReport;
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

    public ComplexityReport getComplexityReport() {
        return complexityReport;
    }

    public void setComplexityReport(ComplexityReport complexityReport) {
        this.complexityReport = complexityReport;
    }
}