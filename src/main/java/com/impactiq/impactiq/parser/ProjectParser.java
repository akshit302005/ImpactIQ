package com.impactiq.impactiq.parser;

import com.impactiq.impactiq.analyzer.ComplexityAnalyzer;
import com.impactiq.impactiq.analyzer.ComplexityReport;
import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.metrics.MetricsCalculator;
import com.impactiq.impactiq.metrics.ProjectMetrics;
import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import com.impactiq.impactiq.report.ReportGenerator;
import com.impactiq.impactiq.ruleengine.RuleEngine;
import com.impactiq.impactiq.ruleengine.RuleResult;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.List;

@Service
public class ProjectParser {

    private final JavaFileScanner javaFileScanner;
    private final JavaParserService javaParserService;
    private final RuleEngine ruleEngine;
    private final MetricsCalculator metricsCalculator;
    private final ReportGenerator reportGenerator;

    private final ComplexityAnalyzer complexityAnalyzer;

    public ProjectParser(
            JavaFileScanner javaFileScanner,
            JavaParserService javaParserService,
            RuleEngine ruleEngine,
            MetricsCalculator metricsCalculator,
            ReportGenerator reportGenerator,
            ComplexityAnalyzer complexityAnalyzer) {

        this.javaFileScanner = javaFileScanner;
        this.javaParserService = javaParserService;
        this.ruleEngine = ruleEngine;
        this.metricsCalculator = metricsCalculator;
        this.reportGenerator = reportGenerator;
        this.complexityAnalyzer = complexityAnalyzer;
    }

    public ProjectReport scanProject(String repositoryPath) {

        List<File> files = javaFileScanner.scanJavaFiles(repositoryPath);

        ProjectReport projectReport = new ProjectReport();
        projectReport.setRepositoryName(new File(repositoryPath).getName());

        for (File file : files) {

            ParsedClass parsedClass = javaParserService.parseJavaFile(file);

            if (parsedClass == null) {
                continue;
            }

            List<RuleResult> ruleResults = ruleEngine.evaluate(parsedClass);

            ComplexityReport complexityReport =
                    complexityAnalyzer.analyze(parsedClass);

            AnalysisReport analysisReport = new AnalysisReport();

            analysisReport.setParsedClass(parsedClass);
            analysisReport.setRuleResults(ruleResults);
            analysisReport.setComplexityReport(
                    complexityAnalyzer.analyze(parsedClass)
            );

            projectReport.addReport(analysisReport);
        }

        ProjectMetrics metrics = metricsCalculator.calculate(projectReport);

        projectReport.setProjectMetrics(metrics);

        // Generate console report
        reportGenerator.generate(projectReport);

        // Return the report for future API/AI/database use
        return projectReport;
    }
}