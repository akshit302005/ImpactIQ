package com.impactiq.impactiq.analysis.impact;

public class ImpactReport {

    private String className;

    private int couplingScore;

    private int impactScore;

    private RiskLevel riskLevel;

    public ImpactReport() {
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public int getCouplingScore() {
        return couplingScore;
    }

    public void setCouplingScore(int couplingScore) {
        this.couplingScore = couplingScore;
    }

    public int getImpactScore() {
        return impactScore;
    }

    public void setImpactScore(int impactScore) {
        this.impactScore = impactScore;
    }

    public RiskLevel getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(RiskLevel riskLevel) {
        this.riskLevel = riskLevel;
    }

    @Override
    public String toString() {
        return "ImpactReport{" +
                "className='" + className + '\'' +
                ", couplingScore=" + couplingScore +
                ", impactScore=" + impactScore +
                ", riskLevel=" + riskLevel +
                '}';
    }
}