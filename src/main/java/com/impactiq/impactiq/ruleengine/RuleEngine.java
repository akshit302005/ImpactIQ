package com.impactiq.impactiq.ruleengine;

import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class RuleEngine {

    private final List<Rule> rules;

    public RuleEngine(List<Rule> rules) {
        this.rules = rules;
    }

    public List<RuleResult> evaluate(ParsedClass parsedClass) {

        List<RuleResult> results = new ArrayList<>();

        for (Rule rule : rules) {
            results.add(rule.evaluate(parsedClass));
        }

        return results;
    }
}