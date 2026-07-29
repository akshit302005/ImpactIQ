package com.impactiq.impactiq.analysis.dependency;

import java.util.ArrayList;
import java.util.List;

public class DependencyReport {

    private List<Dependency> dependencies = new ArrayList<>();

    private int fieldDependencies;

    private int objectCreationDependencies;

    private int inheritanceDependencies;

    private int interfaceDependencies;

    private int totalDependencies;

    public List<Dependency> getDependencies() {
        return dependencies;
    }

    public void setDependencies(List<Dependency> dependencies) {
        this.dependencies = dependencies;
    }

    public void addDependency(Dependency dependency) {
        dependencies.add(dependency);
    }

    public int getFieldDependencies() {
        return fieldDependencies;
    }

    public void setFieldDependencies(int fieldDependencies) {
        this.fieldDependencies = fieldDependencies;
    }

    public int getObjectCreationDependencies() {
        return objectCreationDependencies;
    }

    public void setObjectCreationDependencies(int objectCreationDependencies) {
        this.objectCreationDependencies = objectCreationDependencies;
    }

    public int getInheritanceDependencies() {
        return inheritanceDependencies;
    }

    public void setInheritanceDependencies(int inheritanceDependencies) {
        this.inheritanceDependencies = inheritanceDependencies;
    }

    public int getInterfaceDependencies() {
        return interfaceDependencies;
    }

    public void setInterfaceDependencies(int interfaceDependencies) {
        this.interfaceDependencies = interfaceDependencies;
    }

    public int getTotalDependencies() {
        return totalDependencies;
    }

    public void setTotalDependencies(int totalDependencies) {
        this.totalDependencies = totalDependencies;
    }
}