package com.impactiq.impactiq.ruleengine.rules;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.Rule;
import com.impactiq.impactiq.ruleengine.RuleResult;
import com.impactiq.impactiq.ruleengine.Severity;
import org.springframework.stereotype.Component;

@Component
public class MethodCountRule implements Rule {

    private static final int LIMIT = 20;

    @Override
    public RuleResult evaluate(ParsedClass parsedClass) {

        int count = parsedClass.getMethods().size();

        if (count > LIMIT) {

            return new RuleResult(
                    "Method Count Rule",
                    Severity.MEDIUM,
                    false,
                    "Class contains " + count + " methods. Consider splitting responsibilities."
            );
        }

        return new RuleResult(
                "Method Count Rule",
                Severity.LOW,
                true,
                "Method count is acceptable."
        );
    }
}