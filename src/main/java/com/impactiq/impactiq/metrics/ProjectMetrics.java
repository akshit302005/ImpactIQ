package com.impactiq.impactiq.metrics;

import java.util.ArrayList;
import java.util.List;

public class ProjectMetrics {

    private int totalClasses;
    private int totalInterfaces;
    private int totalPackages;

    private int totalMethods;
    private int totalFields;

    private double averageMethodsPerClass;
    private double averageFieldsPerClass;

    private String largestClass;
    private int largestClassMethodCount;

    private int maintainabilityScore;
    private List<ScoreBreakdown> scoreBreakdown = new ArrayList<>();

    public ProjectMetrics() {
    }

    public int getTotalClasses() {
        return totalClasses;
    }

    public void setTotalClasses(int totalClasses) {
        this.totalClasses = totalClasses;
    }

    public int getTotalInterfaces() {
        return totalInterfaces;
    }

    public void setTotalInterfaces(int totalInterfaces) {
        this.totalInterfaces = totalInterfaces;
    }

    public int getTotalPackages() {
        return totalPackages;
    }

    public void setTotalPackages(int totalPackages) {
        this.totalPackages = totalPackages;
    }

    public int getTotalMethods() {
        return totalMethods;
    }

    public void setTotalMethods(int totalMethods) {
        this.totalMethods = totalMethods;
    }

    public int getTotalFields() {
        return totalFields;
    }

    public void setTotalFields(int totalFields) {
        this.totalFields = totalFields;
    }

    public double getAverageMethodsPerClass() {
        return averageMethodsPerClass;
    }

    public void setAverageMethodsPerClass(double averageMethodsPerClass) {
        this.averageMethodsPerClass = averageMethodsPerClass;
    }

    public double getAverageFieldsPerClass() {
        return averageFieldsPerClass;
    }

    public void setAverageFieldsPerClass(double averageFieldsPerClass) {
        this.averageFieldsPerClass = averageFieldsPerClass;
    }

    public String getLargestClass() {
        return largestClass;
    }

    public void setLargestClass(String largestClass) {
        this.largestClass = largestClass;
    }

    public int getLargestClassMethodCount() {
        return largestClassMethodCount;
    }

    public void setLargestClassMethodCount(int largestClassMethodCount) {
        this.largestClassMethodCount = largestClassMethodCount;
    }

    public int getMaintainabilityScore() {
        return maintainabilityScore;
    }

    public void setMaintainabilityScore(int maintainabilityScore) {
        this.maintainabilityScore = maintainabilityScore;
    }

    public List<ScoreBreakdown> getScoreBreakdown() {
        return scoreBreakdown;
    }

    public void setScoreBreakdown(List<ScoreBreakdown> scoreBreakdown) {
        this.scoreBreakdown = scoreBreakdown;
    }
}