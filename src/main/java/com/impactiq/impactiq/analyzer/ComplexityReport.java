package com.impactiq.impactiq.analyzer;

import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

public class ComplexityReport {

    private String className;

    @Setter
    private int score;

    @Setter
    private ComplexityLevel level;

    private final List<String> reasons = new ArrayList<>();

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public int getScore() {
        return score;
    }

    public ComplexityLevel getLevel() {
        return level;
    }

    public List<String> getReasons() {
        return reasons;
    }
}