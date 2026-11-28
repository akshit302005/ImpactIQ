package com.impactiq.impactiq.ai;

import java.util.List;

public record AiReviewResponse(
        String summary,
        String riskLevel,
        List<String> keyFindings,
        List<String> recommendations
) {}