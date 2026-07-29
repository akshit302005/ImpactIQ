package com.impactiq.impactiq.dto;

import java.util.ArrayList;
import java.util.List;

public class ParsedClass {

    private String packageName;

    private String className;

    private boolean isInterface;

    private boolean isAbstract;

    private List<ParsedMethod> methods = new ArrayList<>();

    private List<ParsedField> fields = new ArrayList<>();

    private List<String> annotations = new ArrayList<>();

    private String extendsClass;

    private List<String> implementedInterfaces = new ArrayList<>();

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
                       List<ParsedMethod> methods) {

        this.packageName = packageName;
        this.className = className;
        this.methods = methods;
    }

    // ----------------------------
    // Basic Information
    // ----------------------------

    public String getPackageName() {
        return packageName;
    }

    public void setPackageName(String packageName) {
        this.packageName = packageName;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }

    public boolean isInterface() {
        return isInterface;
    }

    public void setInterface(boolean anInterface) {
        isInterface = anInterface;
    }

    public boolean isAbstract() {
        return isAbstract;
    }

    public void setAbstract(boolean anAbstract) {
        isAbstract = anAbstract;
    }

    // ----------------------------
    // Methods
    // ----------------------------

    public List<ParsedMethod> getMethods() {
        return methods;
    }

    public void setMethods(List<ParsedMethod> methods) {
        this.methods = methods;
    }

    // ----------------------------
    // Fields
    // ----------------------------

    public List<ParsedField> getFields() {
        return fields;
    }

    public void setFields(List<ParsedField> fields) {
        this.fields = fields;
    }

    // ----------------------------
    // Annotations
    // ----------------------------

    public List<String> getAnnotations() {
        return annotations;
    }

    public void setAnnotations(List<String> annotations) {
        this.annotations = annotations;
    }

    // ----------------------------
    // Inheritance
    // ----------------------------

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

    // ----------------------------
    // Metrics
    // ----------------------------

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

    @Override
    public String toString() {
        return "ParsedClass{" +
                "packageName='" + packageName + '\'' +
                ", className='" + className + '\'' +
                ", isInterface=" + isInterface +
                ", isAbstract=" + isAbstract +
                ", methods=" + methods +
                ", fields=" + fields +
                ", annotations=" + annotations +
                ", extendsClass='" + extendsClass + '\'' +
                ", implementedInterfaces=" + implementedInterfaces +
                ", constructorCount=" + constructorCount +
                ", publicMethodCount=" + publicMethodCount +
                ", privateMethodCount=" + privateMethodCount +
                ", protectedMethodCount=" + protectedMethodCount +
                ", staticMethodCount=" + staticMethodCount +
                ", lineCount=" + lineCount +
                '}';
    }
}