package com.impactiq.impactiq.analyzer.security;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.dto.ParsedMethod;
import org.springframework.stereotype.Service;

@Service
public class SecurityAnalyzer {

    public SecurityReport analyze(ParsedClass parsedClass) {

        SecurityReport report = new SecurityReport();
        report.setClassName(parsedClass.getClassName());

        for (ParsedMethod method : parsedClass.getMethods()) {

            inspectStringLiterals(method, report);

            inspectMethodCalls(method, report);

            inspectObjectCreations(method, report);

            inspectMethodBody(method, report);

            inspectReflection(method, report);
        }

        return report;
    }

    /**
     * Detect hardcoded secrets, API keys and weak hashing.
     */
    private void inspectStringLiterals(ParsedMethod method,
                                       SecurityReport report) {

        for (String literal : method.getStringLiterals()) {

            String value = literal.toLowerCase();

            // Weak hashing
            if (value.equals("md5") || value.equals("sha-1")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.WEAK_HASHING,
                                SecuritySeverity.MEDIUM,
                                "Weak hashing algorithm detected in method '" +
                                        method.getMethodName() + "'."
                        )
                );
            }

            // Hardcoded API Keys
            if (value.startsWith("sk-")
                    || value.startsWith("ghp_")
                    || value.startsWith("akia")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.HARDCODED_API_KEY,
                                SecuritySeverity.CRITICAL,
                                "Possible hardcoded API key detected in method '" +
                                        method.getMethodName() + "'."
                        )
                );
            }

            // Hardcoded Credentials
            if (value.contains("password")
                    || value.contains("passwd")
                    || value.contains("secret")
                    || value.contains("token")
                    || value.contains("apikey")
                    || value.contains("api_key")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.HARDCODED_PASSWORD,
                                SecuritySeverity.HIGH,
                                "Possible hardcoded credential detected in method '" +
                                        method.getMethodName() + "'."
                        )
                );
            }
        }
    }

    /**
     * Detect dangerous method calls.
     */
    private void inspectMethodCalls(ParsedMethod method,
                                    SecurityReport report) {

        for (String call : method.getMethodCalls()) {

            // Runtime.exec()
            if (call.contains("Runtime")
                    && call.endsWith(".exec")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.COMMAND_INJECTION,
                                SecuritySeverity.HIGH,
                                "Runtime.exec() detected in method '" +
                                        method.getMethodName() + "'."
                        )
                );
            }

            // SQL Execution
            if (call.endsWith(".execute")
                    || call.endsWith(".executeQuery")
                    || call.endsWith(".executeUpdate")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.SQL_INJECTION,
                                SecuritySeverity.MEDIUM,
                                "SQL execution detected in method '" +
                                        method.getMethodName() +
                                        "'. Verify PreparedStatement usage."
                        )
                );
            }
        }
    }

    /**
     * Inspect method body for SQL concatenation and HTTP usage.
     */
    private void inspectMethodBody(ParsedMethod method,
                                   SecurityReport report) {

        String body = method.getMethodBody();

        if (body == null || body.isBlank()) {
            return;
        }

        String lower = body.toLowerCase();

        // SQL concatenation
        if ((lower.contains("select")
                || lower.contains("insert")
                || lower.contains("update")
                || lower.contains("delete"))
                && body.contains("+")) {

            report.getIssues().add(
                    new SecurityIssue(
                            SecurityIssueType.SQL_INJECTION,
                            SecuritySeverity.HIGH,
                            "Possible SQL string concatenation in method '" +
                                    method.getMethodName() +
                                    "'. Use PreparedStatement."
                    )
            );
        }

        // HTTP usage
        if (lower.contains("http://")) {

            report.getIssues().add(
                    new SecurityIssue(
                            SecurityIssueType.INSECURE_COMMUNICATION,
                            SecuritySeverity.MEDIUM,
                            "HTTP connection detected in method '" +
                                    method.getMethodName() +
                                    "'. Prefer HTTPS."
                    )
            );
        }
    }

    /**
     * Detect insecure object creation.
     */
    private void inspectObjectCreations(ParsedMethod method,
                                        SecurityReport report) {

        for (String object : method.getObjectCreations()) {

            if (object.equals("Random")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.INSECURE_RANDOM,
                                SecuritySeverity.MEDIUM,
                                "java.util.Random detected in method '" +
                                        method.getMethodName() +
                                        "'. Consider using SecureRandom."
                        )
                );
            }

            if (object.equals("File")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.PATH_TRAVERSAL,
                                SecuritySeverity.LOW,
                                "File object created in method '" +
                                        method.getMethodName() +
                                        "'. Validate file paths."
                        )
                );
            }
        }
    }

    /**
     * Detect reflection usage.
     */
    private void inspectReflection(ParsedMethod method,
                                   SecurityReport report) {

        for (String call : method.getMethodCalls()) {

            if (call.equals("forName")) {

                report.getIssues().add(
                        new SecurityIssue(
                                SecurityIssueType.REFLECTION_USAGE,
                                SecuritySeverity.MEDIUM,
                                "Reflection detected in method '" +
                                        method.getMethodName() +
                                        "'. Review dynamic class loading."
                        )
                );
            }
        }
    }
}