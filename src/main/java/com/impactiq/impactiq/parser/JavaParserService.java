package com.impactiq.impactiq.parser;

import com.github.javaparser.JavaParser;
import com.github.javaparser.ParseResult;
import com.github.javaparser.ast.CompilationUnit;
import com.github.javaparser.ast.body.ClassOrInterfaceDeclaration;
import com.github.javaparser.ast.body.FieldDeclaration;
import com.github.javaparser.ast.body.MethodDeclaration;
import com.github.javaparser.ast.expr.MethodCallExpr;
import com.github.javaparser.ast.expr.ObjectCreationExpr;
import com.github.javaparser.ast.expr.StringLiteralExpr;
import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.dto.ParsedField;
import com.impactiq.impactiq.dto.ParsedMethod;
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

            // -------------------------------------------------
            // Basic Information
            // -------------------------------------------------

            parsedClass.setPackageName(
                    cu.getPackageDeclaration()
                            .map(pd -> pd.getNameAsString())
                            .orElse("default")
            );

            parsedClass.setClassName(clazz.getNameAsString());
            parsedClass.setInterface(clazz.isInterface());
            parsedClass.setAbstract(clazz.isAbstract());

            // -------------------------------------------------
            // Constructors
            // -------------------------------------------------

            parsedClass.setConstructorCount(
                    clazz.getConstructors().size()
            );

            // -------------------------------------------------
            // Methods
            // -------------------------------------------------

            List<ParsedMethod> methods = new ArrayList<>();

            int publicMethods = 0;
            int privateMethods = 0;
            int protectedMethods = 0;
            int staticMethods = 0;

            for (MethodDeclaration method : clazz.getMethods()) {

                ParsedMethod parsedMethod = new ParsedMethod();

                // Name
                parsedMethod.setMethodName(method.getNameAsString());

                // Return Type
                parsedMethod.setReturnType(method.getType().asString());

                // Parameters
                method.getParameters().forEach(parameter ->
                        parsedMethod.getParameters().add(parameter.toString())
                );

                // Annotations
                method.getAnnotations().forEach(annotation ->
                        parsedMethod.getAnnotations().add(annotation.getNameAsString())
                );

                // Modifiers
                parsedMethod.setPublic(method.isPublic());
                parsedMethod.setPrivate(method.isPrivate());
                parsedMethod.setProtected(method.isProtected());
                parsedMethod.setStatic(method.isStatic());

                if (method.isPublic()) publicMethods++;
                if (method.isPrivate()) privateMethods++;
                if (method.isProtected()) protectedMethods++;
                if (method.isStatic()) staticMethods++;

                // Method Body
                parsedMethod.setMethodBody(
                        method.getBody()
                                .map(Object::toString)
                                .orElse("")
                );

                // Method Calls
                method.findAll(MethodCallExpr.class)
                        .forEach(call -> {

                            String fullCall;

                            if (call.getScope().isPresent()) {
                                fullCall = call.getScope().get().toString()
                                        + "."
                                        + call.getNameAsString();
                            } else {
                                fullCall = call.getNameAsString();
                            }

                            parsedMethod.getMethodCalls().add(fullCall);
                        });

                // String Literals
                method.findAll(StringLiteralExpr.class)
                        .forEach(literal ->
                                parsedMethod.getStringLiterals()
                                        .add(literal.getValue())
                        );

                // Object Creations
                method.findAll(ObjectCreationExpr.class)
                        .forEach(object ->
                                parsedMethod.getObjectCreations()
                                        .add(object.getType().getNameAsString())
                        );

                // Line Count
                if (method.getBegin().isPresent() &&
                        method.getEnd().isPresent()) {

                    int lineCount =
                            method.getEnd().get().line
                                    - method.getBegin().get().line + 1;

                    parsedMethod.setLineCount(lineCount);
                }

                methods.add(parsedMethod);
            }

            parsedClass.setMethods(methods);

            parsedClass.setPublicMethodCount(publicMethods);
            parsedClass.setPrivateMethodCount(privateMethods);
            parsedClass.setProtectedMethodCount(protectedMethods);
            parsedClass.setStaticMethodCount(staticMethods);

            // -------------------------------------------------
            // Fields
            // -------------------------------------------------

            List<ParsedField> fields = new ArrayList<>();

            for (FieldDeclaration field : clazz.getFields()) {

                field.getVariables().forEach(variable -> {

                    ParsedField parsedField = new ParsedField();

                    // Field Name
                    parsedField.setFieldName(variable.getNameAsString());

                    // Field Type
                    parsedField.setFieldType(variable.getType().asString());

                    // Modifiers
                    parsedField.setStatic(field.isStatic());
                    parsedField.setFinal(field.isFinal());

                    // Annotations
                    field.getAnnotations().forEach(annotation ->
                            parsedField.getAnnotations()
                                    .add(annotation.getNameAsString())
                    );

                    fields.add(parsedField);
                });
            }

            parsedClass.setFields(fields);

            // -------------------------------------------------
            // Class Annotations
            // -------------------------------------------------

            List<String> annotations = new ArrayList<>();

            clazz.getAnnotations().forEach(annotation ->
                    annotations.add(annotation.getNameAsString())
            );

            parsedClass.setAnnotations(annotations);

            // -------------------------------------------------
            // Inheritance
            // -------------------------------------------------

            if (!clazz.getExtendedTypes().isEmpty()) {

                parsedClass.setExtendsClass(
                        clazz.getExtendedTypes()
                                .getFirst()
                                .get()
                                .getNameAsString()
                );
            }

            // -------------------------------------------------
            // Implemented Interfaces
            // -------------------------------------------------

            List<String> interfaces = new ArrayList<>();

            clazz.getImplementedTypes().forEach(type ->
                    interfaces.add(type.getNameAsString())
            );

            parsedClass.setImplementedInterfaces(interfaces);

            // -------------------------------------------------
            // Class Line Count
            // -------------------------------------------------

            if (clazz.getBegin().isPresent() &&
                    clazz.getEnd().isPresent()) {

                int lineCount =
                        clazz.getEnd().get().line
                                - clazz.getBegin().get().line + 1;

                parsedClass.setLineCount(lineCount);
            }

            return parsedClass;

        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }
    }
}