package com.impactiq.impactiq.ai;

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