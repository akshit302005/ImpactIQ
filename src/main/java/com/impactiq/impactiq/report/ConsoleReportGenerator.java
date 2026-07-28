package com.impactiq.impactiq.report;

import com.impactiq.impactiq.metrics.ProjectMetrics;
import com.impactiq.impactiq.metrics.ScoreBreakdown;
import com.impactiq.impactiq.ruleengine.RuleResult;
import org.springframework.stereotype.Component;

@Component
public class ConsoleReportGenerator implements ReportGenerator {

    @Override
    public void generate(ProjectReport report) {

        System.out.println("\n===============================================");
        System.out.println("              IMPACTIQ REPORT");
        System.out.println("===============================================");

        System.out.println("Repository : " + report.getRepositoryName());

        ProjectMetrics metrics = report.getProjectMetrics();

        if (metrics != null) {

            System.out.println("\n----------- PROJECT METRICS -----------");

            System.out.println("Classes              : " + metrics.getTotalClasses());
            System.out.println("Interfaces           : " + metrics.getTotalInterfaces());
            System.out.println("Packages             : " + metrics.getTotalPackages());

            System.out.println("Methods              : " + metrics.getTotalMethods());
            System.out.println("Fields               : " + metrics.getTotalFields());

            System.out.println("Average Methods/Class: " +
                    metrics.getAverageMethodsPerClass());

            System.out.println("Average Fields/Class : " +
                    metrics.getAverageFieldsPerClass());

            System.out.println("Largest Class        : " +
                    metrics.getLargestClass());

            System.out.println("Largest Method Count : " +
                    metrics.getLargestClassMethodCount());

            if (metrics.getMaintainabilityScore() > 0) {

                System.out.println("Maintainability Score: "
                        + metrics.getMaintainabilityScore());
            }
            System.out.println("\n----------- SCORE BREAKDOWN -----------");

            for (ScoreBreakdown breakdown : metrics.getScoreBreakdown()) {

                System.out.println(
                        breakdown.getReason()
                                + " (" + breakdown.getScore() + ")");
            }
        }

        System.out.println("\n=========== CLASS ANALYSIS ===========");

        for (AnalysisReport analysis : report.getReports()) {

            System.out.println("\n---------------------------------------");

            System.out.println("Package : " +
                    analysis.getParsedClass().getPackageName());

            System.out.println("Class   : " +
                    analysis.getParsedClass().getClassName());

            System.out.println("Methods : " +
                    analysis.getParsedClass().getMethods().size());

            System.out.println("Fields  : " +
                    analysis.getParsedClass().getFields().size());

            System.out.println("\nComplexity");

            System.out.println("Score : "
                    + analysis.getComplexityReport().getScore());

            System.out.println("Level : "
                    + analysis.getComplexityReport().getLevel());

            System.out.println("Reasons");

            for (String reason :
                    analysis.getComplexityReport().getReasons()) {

                System.out.println(" - " + reason);
            }

            System.out.println("\nRule Results");

            for (RuleResult result : analysis.getRuleResults()) {

                System.out.println("  Rule     : " + result.getRuleName());
                System.out.println("  Passed   : " + result.isPassed());
                System.out.println("  Severity : " + result.getSeverity());
                System.out.println("  Message  : " + result.getMessage());
                System.out.println();
            }
        }

        System.out.println("===============================================");
    }
}