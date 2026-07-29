package com.impactiq.impactiq.analyzer.security;

public enum SecurityIssueType {

    HARDCODED_PASSWORD,

    HARDCODED_API_KEY,

    SQL_INJECTION,

    PATH_TRAVERSAL,

    WEAK_HASHING,

    INSECURE_RANDOM,

    COMMAND_INJECTION,

    INSECURE_COMMUNICATION,

    REFLECTION_USAGE
}