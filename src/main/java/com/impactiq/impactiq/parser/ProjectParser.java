package com.impactiq.impactiq.parser;

import com.impactiq.impactiq.dto.ParsedClass;
import com.impactiq.impactiq.ruleengine.RuleEngine;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.List;

@Service
public class ProjectParser {

    private final JavaFileScanner javaFileScanner;
    private final JavaParserService javaParserService;
    private final RuleEngine ruleEngine;

    public ProjectParser(JavaFileScanner javaFileScanner,
                         JavaParserService javaParserService,
                         RuleEngine ruleEngine) {

        this.javaFileScanner = javaFileScanner;
        this.javaParserService = javaParserService;
        this.ruleEngine = ruleEngine;
    }

    public void scanProject(String repositoryPath) {

        List<File> files = javaFileScanner.scanJavaFiles(repositoryPath);

        System.out.println("\n========== PROJECT ANALYSIS ==========\n");

        for (File file : files) {

            ParsedClass parsedClass = javaParserService.parseJavaFile(file);

            if (parsedClass == null) {
                continue;
            }

            System.out.println("--------------------------------");
            System.out.println("Package      : " + parsedClass.getPackageName());
            System.out.println("Class        : " + parsedClass.getClassName());
            System.out.println("Methods      : " + parsedClass.getMethods());
            System.out.println("Fields       : " + parsedClass.getFields());
            System.out.println("Annotations  : " + parsedClass.getAnnotations());
            System.out.println("Extends      : " + parsedClass.getExtendsClass());
            System.out.println("Implements   : " + parsedClass.getImplementedInterfaces());

            // Evaluate rules
            ruleEngine.evaluate(parsedClass);
        }

        System.out.println("\n======================================");
    }
}