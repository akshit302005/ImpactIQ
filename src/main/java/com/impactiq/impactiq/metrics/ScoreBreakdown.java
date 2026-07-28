package com.impactiq.impactiq.metrics;

public class ScoreBreakdown {

    private String reason;

    private int score;

    public ScoreBreakdown() {
    }

    public ScoreBreakdown(String reason, int score) {
        this.reason = reason;
        this.score = score;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }
}