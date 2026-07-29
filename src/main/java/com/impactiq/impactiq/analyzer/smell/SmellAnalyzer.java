package com.impactiq.impactiq.analyzer.smell;

import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

@Service
public class SmellAnalyzer {

    public SmellReport analyze(ParsedClass parsedClass) {

        SmellReport report = new SmellReport();

        report.setClassName(parsedClass.getClassName());

        int methodCount = parsedClass.getMethods().size();
        int fieldCount = parsedClass.getFields().size();

        // GOD CLASS
        if (methodCount > 15 && fieldCount > 8) {

            report.getSmells().add(
                    new CodeSmell(
                            CodeSmellType.GOD_CLASS,
                            SmellSeverity.HIGH,
                            "Class contains too many methods and fields."
                    )
            );
        }

        // LARGE CLASS
        if (parsedClass.getLineCount() > 150) {

            report.getSmells().add(
                    new CodeSmell(
                            CodeSmellType.LARGE_CLASS,
                            SmellSeverity.MEDIUM,
                            "Large source file detected."
                    )
            );
        }

        // EMPTY CLASS
        if (methodCount == 0 && fieldCount == 0) {

            report.getSmells().add(
                    new CodeSmell(
                            CodeSmellType.EMPTY_CLASS,
                            SmellSeverity.LOW,
                            "Class contains no fields and no methods."
                    )
            );
        }

        // DATA CLASS
        if (fieldCount >= 8 && methodCount <= 2) {

            report.getSmells().add(
                    new CodeSmell(
                            CodeSmellType.DATA_CLASS,
                            SmellSeverity.MEDIUM,
                            "Class contains mostly data."
                    )
            );
        }

        // UTILITY CLASS
        if (parsedClass.getStaticMethodCount() >= 5
                && fieldCount == 0) {

            report.getSmells().add(
                    new CodeSmell(
                            CodeSmellType.UTILITY_CLASS,
                            SmellSeverity.LOW,
                            "Utility class detected."
                    )
            );
        }

        return report;
    }
}