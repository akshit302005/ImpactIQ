package com.impactiq.impactiq.parser;

import org.springframework.stereotype.Service;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@Service
public class JavaFileScanner {

    public List<File> scanJavaFiles(String repositoryPath) {

        List<File> javaFiles = new ArrayList<>();

        scan(new File(repositoryPath), javaFiles);

        return javaFiles;
    }

    private void scan(File directory, List<File> javaFiles) {

        File[] files = directory.listFiles();

        if (files == null) {
            return;
        }

        for (File file : files) {

            if (file.isDirectory()) {

                scan(file, javaFiles);

            } else if (file.getName().endsWith(".java")) {

                javaFiles.add(file);

            }
        }
    }
}