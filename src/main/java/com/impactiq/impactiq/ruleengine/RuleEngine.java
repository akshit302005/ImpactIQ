package com.impactiq.impactiq.ruleengine;

import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RuleEngine {

    private final List<Rule> rules;

    public RuleEngine(List<Rule> rules) {
        this.rules = rules;
    }

    public void evaluate(ParsedClass parsedClass) {

        System.out.println("\n========== RULE ENGINE ==========");

        for (Rule rule : rules) {

            RuleResult result = rule.evaluate(parsedClass);

            System.out.println("--------------------------------");
            System.out.println("Rule      : " + result.getRuleName());
            System.out.println("Passed    : " + result.isPassed());
            System.out.println("Severity  : " + result.getSeverity());
            System.out.println("Message   : " + result.getMessage());
        }

        System.out.println("=================================\n");
    }
}