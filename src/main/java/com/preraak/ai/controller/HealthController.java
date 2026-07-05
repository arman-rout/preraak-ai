package com.preraak.ai.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

/**
 * Simple health-check endpoint: GET /api/health
 * Useful to confirm the backend is up before wiring more features.
 */
@RestController
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "preraak-ai",
                "timestamp", Instant.now().toString()
        );
    }
}
