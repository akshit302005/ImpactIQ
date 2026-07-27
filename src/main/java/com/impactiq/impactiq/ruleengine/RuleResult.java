package com.impactiq.impactiq.ruleengine;

public class RuleResult {

    private String ruleName;

    private Severity severity;

    private boolean passed;

    private String message;

    public RuleResult() {
    }

    public RuleResult(String ruleName,
                      Severity severity,
                      boolean passed,
                      String message) {

        this.ruleName = ruleName;
        this.severity = severity;
        this.passed = passed;
        this.message = message;
    }

    public String getRuleName() {
        return ruleName;
    }

    public void setRuleName(String ruleName) {
        this.ruleName = ruleName;
    }

    public Severity getSeverity() {
        return severity;
    }

    public void setSeverity(Severity severity) {
        this.severity = severity;
    }

    public boolean isPassed() {
        return passed;
    }

    public void setPassed(boolean passed) {
        this.passed = passed;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}