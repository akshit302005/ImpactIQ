package com.impactiq.impactiq.parser;

import com.impactiq.impactiq.analysis.project.ProjectAnalysisReport;
import com.impactiq.impactiq.analysis.project.ProjectAnalysisService;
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
    private final ProjectAnalysisService projectAnalysisService;

    public ProjectParser(
            JavaFileScanner javaFileScanner,
            JavaParserService javaParserService,
            RuleEngine ruleEngine,
            MetricsCalculator metricsCalculator,
            ReportGenerator reportGenerator,
            ProjectAnalysisService projectAnalysisService) {

        this.javaFileScanner = javaFileScanner;
        this.javaParserService = javaParserService;
        this.ruleEngine = ruleEngine;
        this.metricsCalculator = metricsCalculator;
        this.reportGenerator = reportGenerator;
        this.projectAnalysisService = projectAnalysisService;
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

            AnalysisReport analysisReport = new AnalysisReport();

            analysisReport.setParsedClass(parsedClass);
            analysisReport.setRuleResults(ruleEngine.evaluate(parsedClass));

            ProjectAnalysisReport projectAnalysisReport =
                    projectAnalysisService.analyze(parsedClass);

            analysisReport.setProjectAnalysisReport(projectAnalysisReport);

            // Populate legacy fields for existing code
            analysisReport.setComplexityReport(
                    projectAnalysisReport.getComplexityReport());

            analysisReport.setSmellReport(
                    projectAnalysisReport.getSmellReport());

            analysisReport.setSecurityReport(
                    projectAnalysisReport.getSecurityReport());

            projectReport.addReport(analysisReport);
        }

        ProjectMetrics metrics = metricsCalculator.calculate(projectReport);

        projectReport.setProjectMetrics(metrics);

        reportGenerator.generate(projectReport);

        return projectReport;
    }
}