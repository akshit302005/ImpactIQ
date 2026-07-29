package com.impactiq.impactiq.analysis.project;

import com.impactiq.impactiq.analysis.dependency.DependencyAnalyzer;
import com.impactiq.impactiq.analysis.dependency.DependencyReport;
import com.impactiq.impactiq.analysis.impact.ImpactAnalyzer;
import com.impactiq.impactiq.analysis.impact.ImpactReport;
import com.impactiq.impactiq.analyzer.ComplexityAnalyzer;
import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.analyzer.security.SecurityAnalyzer;
import com.impactiq.impactiq.analyzer.security.SecurityReport;
import com.impactiq.impactiq.analyzer.smell.SmellAnalyzer;
import com.impactiq.impactiq.analyzer.smell.SmellReport;
import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

@Service
public class ProjectAnalysisService {

    private final ComplexityAnalyzer complexityAnalyzer;
    private final SecurityAnalyzer securityAnalyzer;
    private final SmellAnalyzer smellAnalyzer;
    private final DependencyAnalyzer dependencyAnalyzer;
    private final ImpactAnalyzer impactAnalyzer;

    public ProjectAnalysisService(
            ComplexityAnalyzer complexityAnalyzer,
            SecurityAnalyzer securityAnalyzer,
            SmellAnalyzer smellAnalyzer,
            DependencyAnalyzer dependencyAnalyzer,
            ImpactAnalyzer impactAnalyzer
    ) {
        this.complexityAnalyzer = complexityAnalyzer;
        this.securityAnalyzer = securityAnalyzer;
        this.smellAnalyzer = smellAnalyzer;
        this.dependencyAnalyzer = dependencyAnalyzer;
        this.impactAnalyzer = impactAnalyzer;
    }

    public ProjectAnalysisReport analyze(ParsedClass parsedClass) {

        ProjectAnalysisReport report = new ProjectAnalysisReport();

        report.setClassName(parsedClass.getClassName());

        ComplexityReport complexityReport =
                complexityAnalyzer.analyze(parsedClass);

        SecurityReport securityReport =
                securityAnalyzer.analyze(parsedClass);

        SmellReport smellReport =
                smellAnalyzer.analyze(parsedClass);

        DependencyReport dependencyReport =
                dependencyAnalyzer.analyze(parsedClass);

        ImpactReport impactReport =
                impactAnalyzer.analyze(
                        parsedClass.getClassName(),
                        dependencyReport
                );

        report.setComplexityReport(complexityReport);
        report.setSecurityReport(securityReport);
        report.setSmellReport(smellReport);
        report.setDependencyReport(dependencyReport);
        report.setImpactReport(impactReport);

        return report;
    }
}