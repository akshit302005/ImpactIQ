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

            List<String> methods = new ArrayList<>();

            int publicMethods = 0;
            int privateMethods = 0;
            int protectedMethods = 0;
            int staticMethods = 0;

            for (MethodDeclaration method : clazz.getMethods()) {

                methods.add(method.getNameAsString());

                if (method.isPublic()) {
                    publicMethods++;
                }

                if (method.isPrivate()) {
                    privateMethods++;
                }

                if (method.isProtected()) {
                    protectedMethods++;
                }

                if (method.isStatic()) {
                    staticMethods++;
                }
            }

            parsedClass.setMethods(methods);

            parsedClass.setPublicMethodCount(publicMethods);
            parsedClass.setPrivateMethodCount(privateMethods);
            parsedClass.setProtectedMethodCount(protectedMethods);
            parsedClass.setStaticMethodCount(staticMethods);

            // -------------------------------------------------
            // Fields
            // -------------------------------------------------

            List<String> fields = new ArrayList<>();

            for (FieldDeclaration field : clazz.getFields()) {

                field.getVariables().forEach(variable ->
                        fields.add(variable.getNameAsString())
                );
            }

            parsedClass.setFields(fields);

            // -------------------------------------------------
            // Annotations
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
            // Lines of Code
            // -------------------------------------------------

            if (clazz.getBegin().isPresent() && clazz.getEnd().isPresent()) {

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