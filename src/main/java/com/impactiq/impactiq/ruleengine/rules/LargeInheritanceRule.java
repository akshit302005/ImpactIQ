package com.impactiq.impactiq.ruleengine.rules;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.Rule;
import com.impactiq.impactiq.ruleengine.RuleResult;
import com.impactiq.impactiq.ruleengine.Severity;
import org.springframework.stereotype.Component;

@Component
public class LargeInheritanceRule implements Rule {

    @Override
    public RuleResult evaluate(ParsedClass parsedClass) {

        if (parsedClass.getExtendsClass() != null) {

            return new RuleResult(
                    "Inheritance Rule",
                    Severity.LOW,
                    true,
                    "Extends " + parsedClass.getExtendsClass()
            );
        }

        return new RuleResult(
                "Inheritance Rule",
                Severity.LOW,
                true,
                "No inheritance detected."
        );
    }
}