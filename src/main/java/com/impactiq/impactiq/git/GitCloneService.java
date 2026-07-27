package com.impactiq.impactiq.git;

import org.eclipse.jgit.api.Git;
import org.springframework.stereotype.Service;

import java.io.File;

@Service
public class GitCloneService {

    public String cloneRepository(String repositoryUrl) {

        try {

            String projectName = repositoryUrl.substring(repositoryUrl.lastIndexOf("/") + 1)
                    .replace(".git", "");

            File repositoriesFolder = new File("repositories");

            if (!repositoriesFolder.exists()) {
                repositoriesFolder.mkdirs();
            }

            File directory = new File(repositoriesFolder, projectName);
            if (directory.exists()) {
                return directory.getAbsolutePath();
            }
            Git.cloneRepository()
                    .setURI(repositoryUrl)
                    .setDirectory(directory)
                    .call();

            return directory.getAbsolutePath();

        } catch (Exception e) {
            throw new RuntimeException("Failed to clone repository", e);
        }
    }
}