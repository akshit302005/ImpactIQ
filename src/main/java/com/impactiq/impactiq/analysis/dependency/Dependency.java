package com.impactiq.impactiq.analysis.dependency;

public class Dependency {

    private String sourceClass;
    private String targetClass;
    private DependencyType type;

    public Dependency() {
    }

    public Dependency(String sourceClass,
                      String targetClass,
                      DependencyType type) {

        this.sourceClass = sourceClass;
        this.targetClass = targetClass;
        this.type = type;
    }

    public String getSourceClass() {
        return sourceClass;
    }

    public void setSourceClass(String sourceClass) {
        this.sourceClass = sourceClass;
    }

    public String getTargetClass() {
        return targetClass;
    }

    public void setTargetClass(String targetClass) {
        this.targetClass = targetClass;
    }

    public DependencyType getType() {
        return type;
    }

    public void setType(DependencyType type) {
        this.type = type;
    }

    @Override
    public String toString() {
        return type + ": " + sourceClass + " -> " + targetClass;
    }
}