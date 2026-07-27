package com.impactiq.impactiq.dto;

public class ParsedMethod {

    private String methodName;

    public ParsedMethod() {
    }

    public ParsedMethod(String methodName) {
        this.methodName = methodName;
    }

    public String getMethodName() {
        return methodName;
    }

    public void setMethodName(String methodName) {
        this.methodName = methodName;
    }
}