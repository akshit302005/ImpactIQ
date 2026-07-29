package com.impactiq.impactiq.analyzer.smell;

import java.util.ArrayList;
import java.util.List;

public class SmellReport {

    private String className;

    private final List<CodeSmell> smells = new ArrayList<>();

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public List<CodeSmell> getSmells() {
        return smells;
    }

    public boolean hasSmells() {
        return !smells.isEmpty();
    }
}