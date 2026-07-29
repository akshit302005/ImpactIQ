package com.impactiq.impactiq.analysis.dependency;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.dto.ParsedField;
import com.impactiq.impactiq.dto.ParsedMethod;
import org.springframework.stereotype.Component;
import java.util.HashSet;
import java.util.Set;
@Component
public class DependencyAnalyzer {

    public DependencyReport analyze(ParsedClass parsedClass) {

        DependencyReport report = new DependencyReport();

        String source = parsedClass.getClassName();
        Set<String> uniqueDependencies = new HashSet<>();

        // -------------------------------------------------
        // Field Dependencies
        // -------------------------------------------------

        for (ParsedField field : parsedClass.getFields()) {

            String key = DependencyType.FIELD + ":" + field.getFieldType();

            if (uniqueDependencies.add(key)) {

                report.addDependency(
                        new Dependency(
                                source,
                                field.getFieldType(),
                                DependencyType.FIELD
                        )
                );

                report.setFieldDependencies(
                        report.getFieldDependencies() + 1
                );
            }
        }

        // -------------------------------------------------
        // Inheritance
        // -------------------------------------------------

        if (parsedClass.getExtendsClass() != null) {
            String key = DependencyType.EXTENDS + ":" + parsedClass.getExtendsClass();

            if (uniqueDependencies.add(key)) {

                report.addDependency(
                        new Dependency(
                                source,
                                parsedClass.getExtendsClass(),
                                DependencyType.EXTENDS
                        )
                );

                report.setInheritanceDependencies(
                        report.getInheritanceDependencies() + 1
                );
            }
        }

        // -------------------------------------------------
        // Implemented Interfaces
        // -------------------------------------------------

        for (String iface : parsedClass.getImplementedInterfaces()) {

            String key = DependencyType.IMPLEMENTS + ":" + iface;

            if (uniqueDependencies.add(key)) {

                report.addDependency(
                        new Dependency(
                                source,
                                iface,
                                DependencyType.IMPLEMENTS
                        )
                );

                report.setInterfaceDependencies(
                        report.getInterfaceDependencies() + 1
                );
            }
        }

        // -------------------------------------------------
        // Object Creation
        // -------------------------------------------------

        for (ParsedMethod method : parsedClass.getMethods()) {

            for (String object : method.getObjectCreations()) {

                String key = DependencyType.OBJECT_CREATION + ":" + object;

                if (uniqueDependencies.add(key)) {

                    report.addDependency(
                            new Dependency(
                                    source,
                                    object,
                                    DependencyType.OBJECT_CREATION
                            )
                    );

                    report.setObjectCreationDependencies(
                            report.getObjectCreationDependencies() + 1
                    );
                }
            }
        }

        // -------------------------------------------------
        // Total Dependencies
        // -------------------------------------------------

        report.setTotalDependencies(
                report.getDependencies().size()
        );

        return report;
    }
}