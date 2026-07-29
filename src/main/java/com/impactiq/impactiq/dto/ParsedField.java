package com.impactiq.impactiq.dto;

import java.util.ArrayList;
import java.util.List;

public class ParsedField {

    private String fieldName;

    private String fieldType;

    private boolean isStatic;

    private boolean isFinal;

    private List<String> annotations = new ArrayList<>();

    public ParsedField() {
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public String getFieldType() {
        return fieldType;
    }

    public void setFieldType(String fieldType) {
        this.fieldType = fieldType;
    }

    public boolean isStatic() {
        return isStatic;
    }

    public void setStatic(boolean aStatic) {
        isStatic = aStatic;
    }

    public boolean isFinal() {
        return isFinal;
    }

    public void setFinal(boolean aFinal) {
        isFinal = aFinal;
    }

    public List<String> getAnnotations() {
        return annotations;
    }

    public void setAnnotations(List<String> annotations) {
        this.annotations = annotations;
    }

    @Override
    public String toString() {
        return "ParsedField{" +
                "fieldName='" + fieldName + '\'' +
                ", fieldType='" + fieldType + '\'' +
                ", isStatic=" + isStatic +
                ", isFinal=" + isFinal +
                ", annotations=" + annotations +
                '}';
    }
}