package com.impactiq.impactiq.analysis.impact;

import com.impactiq.impactiq.analysis.dependency.DependencyReport;
import org.springframework.stereotype.Component;

@Component
public class ImpactAnalyzer {

    public ImpactReport analyze(String className,
                                DependencyReport dependencyReport) {

        ImpactReport report = new ImpactReport();

        report.setClassName(className);

        int couplingScore = dependencyReport.getTotalDependencies();

        report.setCouplingScore(couplingScore);

        int impactScore =

                dependencyReport.getFieldDependencies() * 2 +

                        dependencyReport.getObjectCreationDependencies() +

                        dependencyReport.getInheritanceDependencies() * 3 +

                        dependencyReport.getInterfaceDependencies() * 2;

        report.setImpactScore(impactScore);

        if (impactScore >= 10) {

            report.setRiskLevel(RiskLevel.HIGH);

        } else if (impactScore >= 5) {

            report.setRiskLevel(RiskLevel.MEDIUM);

        } else {

            report.setRiskLevel(RiskLevel.LOW);
        }

        return report;
    }
}