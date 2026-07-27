package com.impactiq.impactiq.ruleengine.rules;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.Rule;
import com.impactiq.impactiq.ruleengine.RuleResult;
import com.impactiq.impactiq.ruleengine.Severity;
import org.springframework.stereotype.Component;

@Component
public class MissingAnnotationRule implements Rule {

    @Override
    public RuleResult evaluate(ParsedClass parsedClass) {

        if (parsedClass.getClassName().endsWith("Controller")
                && !parsedClass.getAnnotations().contains("RestController")) {

            return new RuleResult(
                    "Missing Annotation Rule",
                    Severity.HIGH,
                    false,
                    "Controller class should have @RestController."
            );
        }

        return new RuleResult(
                "Missing Annotation Rule",
                Severity.LOW,
                true,
                "Annotation check passed."
        );
    }
}