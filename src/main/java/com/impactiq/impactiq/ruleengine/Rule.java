package com.impactiq.impactiq.ruleengine;

import com.impactiq.impactiq.dto.ParsedClass;

public interface Rule {

    RuleResult evaluate(ParsedClass parsedClass);

}