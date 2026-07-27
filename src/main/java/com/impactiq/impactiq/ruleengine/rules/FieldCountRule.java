package com.impactiq.impactiq.ruleengine.rules;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.Rule;
import com.impactiq.impactiq.ruleengine.RuleResult;
import com.impactiq.impactiq.ruleengine.Severity;
import org.springframework.stereotype.Component;

@Component
public class FieldCountRule implements Rule {

    private static final int LIMIT = 10;

    @Override
    public RuleResult evaluate(ParsedClass parsedClass) {

        int count = parsedClass.getFields().size();

        if (count > LIMIT) {

            return new RuleResult(
                    "Field Count Rule",
                    Severity.HIGH,
                    false,
                    "Class contains " + count + " fields. Possible God Class."
            );
        }

        return new RuleResult(
                "Field Count Rule",
                Severity.LOW,
                true,
                "Field count is acceptable."
        );
    }
}