package com.impactiq.impactiq.analyzer;

import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

@Service
public class ComplexityAnalyzer {

    public ComplexityReport analyze(ParsedClass parsedClass) {

        ComplexityReport report = new ComplexityReport();

        report.setClassName(parsedClass.getClassName());

        int score = 0;

        if (parsedClass.getMethods().size() > 20) {
            score += 25;
            report.getReasons().add("Large class");
        }

        if (parsedClass.getFields().size() > 10) {
            score += 20;
            report.getReasons().add("Too many fields");
        }

        if (parsedClass.getPublicMethodCount() > 15) {
            score += 20;
            report.getReasons().add("Large public API");
        }

        if (parsedClass.getConstructorCount() > 3) {
            score += 15;
            report.getReasons().add("Multiple constructors");
        }

        if (parsedClass.getLineCount() > 300) {
            score += 20;
            report.getReasons().add("Large source file");
        }

        report.setScore(score);

        if (score < 20)
            report.setLevel(ComplexityLevel.LOW);
        else if (score < 40)
            report.setLevel(ComplexityLevel.MEDIUM);
        else if (score < 70)
            report.setLevel(ComplexityLevel.HIGH);
        else
            report.setLevel(ComplexityLevel.CRITICAL);

        return report;
    }
}