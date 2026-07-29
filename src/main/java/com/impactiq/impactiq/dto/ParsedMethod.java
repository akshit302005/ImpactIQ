package com.impactiq.impactiq.dto;

import java.util.ArrayList;
import java.util.List;

public class ParsedMethod {

    private String methodName;

    private String returnType;

    private List<String> parameters = new ArrayList<>();

    private List<String> annotations = new ArrayList<>();

    private List<String> methodCalls = new ArrayList<>();

    private List<String> stringLiterals = new ArrayList<>();

    private List<String> objectCreations = new ArrayList<>();

    private String methodBody;

    private int lineCount;

    private boolean isPublic;

    private boolean isPrivate;

    private boolean isProtected;

    private boolean isStatic;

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

    public String getReturnType() {
        return returnType;
    }

    public void setReturnType(String returnType) {
        this.returnType = returnType;
    }

    public List<String> getParameters() {
        return parameters;
    }

    public void setParameters(List<String> parameters) {
        this.parameters = parameters;
    }

    public List<String> getAnnotations() {
        return annotations;
    }

    public void setAnnotations(List<String> annotations) {
        this.annotations = annotations;
    }

    public List<String> getMethodCalls() {
        return methodCalls;
    }

    public void setMethodCalls(List<String> methodCalls) {
        this.methodCalls = methodCalls;
    }

    public List<String> getStringLiterals() {
        return stringLiterals;
    }

    public void setStringLiterals(List<String> stringLiterals) {
        this.stringLiterals = stringLiterals;
    }

    public List<String> getObjectCreations() {
        return objectCreations;
    }

    public void setObjectCreations(List<String> objectCreations) {
        this.objectCreations = objectCreations;
    }

    public String getMethodBody() {
        return methodBody;
    }

    public void setMethodBody(String methodBody) {
        this.methodBody = methodBody;
    }

    public int getLineCount() {
        return lineCount;
    }

    public void setLineCount(int lineCount) {
        this.lineCount = lineCount;
    }

    public boolean isPublic() {
        return isPublic;
    }

    public void setPublic(boolean aPublic) {
        isPublic = aPublic;
    }

    public boolean isPrivate() {
        return isPrivate;
    }

    public void setPrivate(boolean aPrivate) {
        isPrivate = aPrivate;
    }

    public boolean isProtected() {
        return isProtected;
    }

    public void setProtected(boolean aProtected) {
        isProtected = aProtected;
    }

    public boolean isStatic() {
        return isStatic;
    }

    public void setStatic(boolean aStatic) {
        isStatic = aStatic;
    }

    @Override
    public String toString() {
        return "ParsedMethod{" +
                "methodName='" + methodName + '\'' +
                ", returnType='" + returnType + '\'' +
                ", parameters=" + parameters +
                ", annotations=" + annotations +
                ", methodCalls=" + methodCalls +
                ", stringLiterals=" + stringLiterals +
                ", objectCreations=" + objectCreations +
                ", lineCount=" + lineCount +
                ", isPublic=" + isPublic +
                ", isPrivate=" + isPrivate +
                ", isProtected=" + isProtected +
                ", isStatic=" + isStatic +
                '}';
    }
}