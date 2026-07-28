package com.impactiq.impactiq.dto;

import lombok.Getter;

import java.util.List;

public class ParsedClass {

    @Getter
    private String packageName;
    private String className;

    private boolean isInterface;
    private boolean isAbstract;

    private List<String> methods;
    private List<String> fields;
    private List<String> annotations;

    private String extendsClass;
    private List<String> implementedInterfaces;

    private int constructorCount;

    private int publicMethodCount;

    private int privateMethodCount;

    private int protectedMethodCount;

    private int staticMethodCount;

    private int lineCount;

    public ParsedClass() {
    }

    public ParsedClass(String packageName,
                       String className,
                       List<String> methods) {

        this.packageName = packageName;
        this.className = className;
        this.methods = methods;

    }

    public String getClassName() {
        return className;
    }

    public List<String> getMethods() {
        return methods;
    }

    public void setPackageName(String packageName) {
        this.packageName = packageName;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public void setMethods(List<String> methods) {
        this.methods = methods;
    }

    public List<String> getAnnotations() {
        return annotations;
    }

    public void setAnnotations(List<String> annotations) {
        this.annotations = annotations;
    }

    public List<String> getFields() {
        return fields;
    }

    public void setFields(List<String> fields) {
        this.fields = fields;
    }

    public boolean isAbstract() {
        return isAbstract;
    }

    public void setAbstract(boolean anAbstract) {
        isAbstract = anAbstract;
    }

    public boolean isInterface() {
        return isInterface;
    }

    public void setInterface(boolean anInterface) {
        isInterface = anInterface;
    }

    public String getExtendsClass() {
        return extendsClass;
    }

    public void setExtendsClass(String extendsClass) {
        this.extendsClass = extendsClass;
    }

    public List<String> getImplementedInterfaces() {
        return implementedInterfaces;
    }

    public void setImplementedInterfaces(List<String> implementedInterfaces) {
        this.implementedInterfaces = implementedInterfaces;
    }

    public int getConstructorCount() {
        return constructorCount;
    }

    public void setConstructorCount(int constructorCount) {
        this.constructorCount = constructorCount;
    }

    public int getPublicMethodCount() {
        return publicMethodCount;
    }

    public void setPublicMethodCount(int publicMethodCount) {
        this.publicMethodCount = publicMethodCount;
    }

    public int getPrivateMethodCount() {
        return privateMethodCount;
    }

    public void setPrivateMethodCount(int privateMethodCount) {
        this.privateMethodCount = privateMethodCount;
    }

    public int getProtectedMethodCount() {
        return protectedMethodCount;
    }

    public void setProtectedMethodCount(int protectedMethodCount) {
        this.protectedMethodCount = protectedMethodCount;
    }

    public int getStaticMethodCount() {
        return staticMethodCount;
    }

    public void setStaticMethodCount(int staticMethodCount) {
        this.staticMethodCount = staticMethodCount;
    }

    public int getLineCount() {
        return lineCount;
    }

    public void setLineCount(int lineCount) {
        this.lineCount = lineCount;
    }
}