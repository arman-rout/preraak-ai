package com.preraak.ai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Preraak AI backend.
 *
 * Run this class in Eclipse STS as "Spring Boot App" (or "Java Application").
 * Once running, the static frontend is served at:  http://localhost:8080/
 * and the REST API is available under:              http://localhost:8080/api/...
 */
@SpringBootApplication
public class PreraakAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(PreraakAiApplication.class, args);
    }
}
