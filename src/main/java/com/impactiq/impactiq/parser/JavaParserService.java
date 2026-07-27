package com.impactiq.impactiq.parser;

import com.github.javaparser.JavaParser;
import com.github.javaparser.ParseResult;
import com.github.javaparser.ast.CompilationUnit;
import com.github.javaparser.ast.body.ClassOrInterfaceDeclaration;
import com.github.javaparser.ast.body.FieldDeclaration;
import com.github.javaparser.ast.body.MethodDeclaration;
import com.impactiq.impactiq.dto.ParsedClass;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Service
public class JavaParserService {

    private final JavaParser parser = new JavaParser();

    public ParsedClass parseJavaFile(File file) {

        try {

            ParseResult<CompilationUnit> result = parser.parse(file);

            if (result.getResult().isEmpty()) {
                return null;
            }

            CompilationUnit cu = result.getResult().get();

            ClassOrInterfaceDeclaration clazz = cu
                    .findFirst(ClassOrInterfaceDeclaration.class)
                    .orElse(null);

            if (clazz == null) {
                return null;
            }

            ParsedClass parsedClass = new ParsedClass();

            parsedClass.setPackageName(
                    cu.getPackageDeclaration()
                            .map(pd -> pd.getNameAsString())
                            .orElse("default")
            );

            parsedClass.setClassName(clazz.getNameAsString());

            parsedClass.setInterface(clazz.isInterface());

            parsedClass.setAbstract(clazz.isAbstract());

            // ------------------------
            // Methods
            // ------------------------

            List<String> methods = new ArrayList<>();

            for (MethodDeclaration method : clazz.getMethods()) {
                methods.add(method.getNameAsString());
            }

            parsedClass.setMethods(methods);

            // ------------------------
            // Fields
            // ------------------------

            List<String> fields = new ArrayList<>();

            for (FieldDeclaration field : clazz.getFields()) {

                field.getVariables().forEach(variable ->
                        fields.add(variable.getNameAsString())
                );

            }

            parsedClass.setFields(fields);

            // ------------------------
            // Annotations
            // ------------------------

            List<String> annotations = new ArrayList<>();

            clazz.getAnnotations().forEach(annotation ->
                    annotations.add(annotation.getNameAsString())
            );

            parsedClass.setAnnotations(annotations);

            // ------------------------
            // Extends
            // ------------------------

            if (!clazz.getExtendedTypes().isEmpty()) {

                parsedClass.setExtendsClass(
                        clazz.getExtendedTypes()
                                .getFirst()
                                .get()
                                .getNameAsString()
                );

            }

            // ------------------------
            // Implements
            // ------------------------

            List<String> interfaces = new ArrayList<>();

            clazz.getImplementedTypes().forEach(type ->
                    interfaces.add(type.getNameAsString())
            );

            parsedClass.setImplementedInterfaces(interfaces);

            return parsedClass;

        } catch (Exception e) {

            e.printStackTrace();
            return null;

        }
    }
}