package com.impactiq.impactiq.ai;
import com.impactiq.impactiq.report.AnalysisReport;

import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class AIReviewService {

    private final ChatClient chatClient;

    public AIReviewService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public AIReview review(ParsedClass parsedClass) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
                You are a senior Java software architect.

                Analyze the following Java class and provide:

                1. A short summary.
                2. Main strengths.
                3. Main weaknesses.
                4. Refactoring suggestions.

                Keep the response concise and professional.

                -----------------------------------
                """);

        prompt.append("\nClass Name: ")
                .append(parsedClass.getClassName());

        prompt.append("\nPackage: ")
                .append(parsedClass.getPackageName());

        prompt.append("\nInterface: ")
                .append(parsedClass.isInterface());

        prompt.append("\nAbstract: ")
                .append(parsedClass.isAbstract());

        prompt.append("\nMethods: ")
                .append(parsedClass.getMethods().size());

        prompt.append("\nFields: ")
                .append(parsedClass.getFields().size());

        prompt.append("\nAnnotations: ")
                .append(parsedClass.getAnnotations());

        prompt.append("\nExtends: ")
                .append(parsedClass.getExtendsClass());

        prompt.append("\nImplements: ")
                .append(parsedClass.getImplementedInterfaces());

        prompt.append("\nLines of Code: ")
                .append(parsedClass.getLineCount());

        String response = chatClient.prompt()
                .user(prompt.toString())
                .call()
                .content();

        AIReview review = new AIReview();
        review.setSummary(response);

        return review;
    }
    public AIReview review(String className, AnalysisReport report) {
        var proj = report.getProjectAnalysisReport();
        StringBuilder prompt = new StringBuilder();

        prompt.append("Analyze the following static analysis report for a Java class.\n");
        prompt.append("Class Name: ").append(className).append("\n");

        if (proj != null && proj.getComplexityReport() != null) {
            var c = proj.getComplexityReport();
            prompt.append("Complexity Score: ").append(c.getScore())
                    .append(" (Level: ").append(c.getLevel()).append(")\n");
        }

        if (proj != null && proj.getSecurityReport() != null) {
            var issues = proj.getSecurityReport().getIssues();
            prompt.append("Security Issues (").append(issues.size()).append("):\n");
            issues.forEach(i -> prompt.append("- ").append(i.toString()).append("\n"));
        }

        if (proj != null && proj.getSmellReport() != null) {
            var smells = proj.getSmellReport().getSmells();
            prompt.append("Code Smells (").append(smells.size()).append("):\n");
            smells.forEach(s -> prompt.append("- ").append(s.toString()).append("\n"));
        }

        if (proj != null && proj.getDependencyReport() != null) {
            prompt.append("Total Dependencies: ")
                    .append(proj.getDependencyReport().getTotalDependencies())
                    .append("\n");
        }

        if (report.getRuleResults() != null) {
            long failed = report.getRuleResults().stream()
                    .filter(r -> r != null && !r.isPassed())
                    .count();
            prompt.append("Failed Architecture Rules: ").append(failed).append("\n");
        }

        prompt.append("""
                Return:
                - summary: concise 2-3 sentence architectural overview
                - riskLevel: LOW, MEDIUM, HIGH, or CRITICAL
                - strengths: 2-3 short bullet points
                - weaknesses: 2-3 short bullet points tied to the metrics
                - recommendations: 2-3 concrete refactoring or security fixes
                """);

        try {
            return chatClient.prompt()
                    .system("You are a senior Java software architect. Return concise, concrete code review feedback.")
                    .user(prompt.toString())
                    .call()
                    .entity(AIReview.class);
        } catch (Exception e) {
            // Fallback if a smaller local Ollama model returns non-JSON text
            String raw = chatClient.prompt()
                    .user(prompt.toString())
                    .call()
                    .content();
            AIReview fallback = new AIReview();
            fallback.setSummary(raw);
            fallback.setRiskLevel("UNKNOWN");
            return fallback;
        }
    }

    // Temporary helper method for testing
    public AIReview review(String prompt) {

        String response = chatClient.prompt()
                .user(prompt)
                .call()
                .content();

        AIReview review = new AIReview();
        review.setSummary(response);

        return review;
    }
}