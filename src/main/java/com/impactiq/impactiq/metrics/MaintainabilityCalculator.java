package com.impactiq.impactiq.metrics;

import com.impactiq.impactiq.report.AnalysisReport;
import com.impactiq.impactiq.report.ProjectReport;
import org.springframework.stereotype.Service;

@Service
public class MaintainabilityCalculator {

    public int calculate(ProjectReport projectReport,
                         ProjectMetrics metrics) {

        int score = 100;

        for (AnalysisReport report : projectReport.getReports()) {

            int methods =
                    report.getParsedClass().getMethods().size();

            if (methods > 10) {

                score -= 5;

                metrics.getScoreBreakdown().add(
                        new ScoreBreakdown(
                                report.getParsedClass().getClassName()
                                        + " has too many methods",
                                -5));
            }

            int fields =
                    report.getParsedClass().getFields().size();

            if (fields > 10) {

                score -= 3;

                metrics.getScoreBreakdown().add(
                        new ScoreBreakdown(
                                report.getParsedClass().getClassName()
                                        + " has too many fields",
                                -3));
            }
        }

        if (score < 0) {
            score = 0;
        }

        return score;
    }
}