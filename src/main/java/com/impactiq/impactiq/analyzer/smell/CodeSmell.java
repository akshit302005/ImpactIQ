package com.impactiq.impactiq.analyzer.smell;

public class CodeSmell {

    private CodeSmellType type;

    private SmellSeverity severity;

    private String description;

    public CodeSmell() {
    }

    public CodeSmell(CodeSmellType type,
                     SmellSeverity severity,
                     String description) {

        this.type = type;
        this.severity = severity;
        this.description = description;
    }

    public CodeSmellType getType() {
        return type;
    }

    public void setType(CodeSmellType type) {
        this.type = type;
    }

    public SmellSeverity getSeverity() {
        return severity;
    }

    public void setSeverity(SmellSeverity severity) {
        this.severity = severity;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}