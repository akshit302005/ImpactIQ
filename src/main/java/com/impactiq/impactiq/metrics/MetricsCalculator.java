package com.impactiq.impactiq.metrics;

import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import org.springframework.stereotype.Service;

@Service
public class MetricsCalculator {

    private final MaintainabilityCalculator maintainabilityCalculator;

    public MetricsCalculator(MaintainabilityCalculator maintainabilityCalculator) {
        this.maintainabilityCalculator = maintainabilityCalculator;
    }

    public ProjectMetrics calculate(ProjectReport projectReport) {

        ProjectMetrics metrics = new ProjectMetrics();

        int totalClasses = 0;
        int totalInterfaces = 0;
        int totalMethods = 0;
        int totalFields = 0;

        String largestClass = "";
        int largestMethodCount = 0;

        for (AnalysisReport report : projectReport.getReports()) {

            if (report.getParsedClass().isInterface()) {
                totalInterfaces++;
            } else {
                totalClasses++;
            }

            int methods = report.getParsedClass().getMethods().size();
            int fields = report.getParsedClass().getFields().size();

            totalMethods += methods;
            totalFields += fields;

            if (methods > largestMethodCount) {
                largestMethodCount = methods;
                largestClass = report.getParsedClass().getClassName();
            }
        }

        metrics.setTotalClasses(totalClasses);
        metrics.setTotalInterfaces(totalInterfaces);
        metrics.setTotalMethods(totalMethods);
        metrics.setTotalFields(totalFields);

        metrics.setTotalPackages(
                (int) projectReport.getReports()
                        .stream()
                        .map(r -> r.getParsedClass().getPackageName())
                        .distinct()
                        .count()
        );

        metrics.setAverageMethodsPerClass(
                totalClasses == 0 ? 0 :
                        (double) totalMethods / totalClasses);

        metrics.setAverageFieldsPerClass(
                totalClasses == 0 ? 0 :
                        (double) totalFields / totalClasses);

        metrics.setLargestClass(largestClass);
        metrics.setLargestClassMethodCount(largestMethodCount);

        // Calculate maintainability score
        int score = maintainabilityCalculator.calculate(projectReport, metrics);
        metrics.setMaintainabilityScore(score);

        return metrics;
    }
}