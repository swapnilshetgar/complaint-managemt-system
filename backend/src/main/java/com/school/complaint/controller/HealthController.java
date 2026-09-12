package com.school.complaint.controller;

import com.school.complaint.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Health & Status", description = "System health check and diagnostic endpoints")
public class HealthController {

    private final DataSource dataSource;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping("/health")
    @Operation(summary = "System Health Check", description = "Returns the operational status of the core services and database connectivity")
    public ResponseEntity<HealthResponse> getHealth() {
        Map<String, Object> details = new HashMap<>();
        String dbStatus = "UP";
        
        try (Connection conn = dataSource.getConnection()) {
            details.put("database", "CONNECTED (" + conn.getMetaData().getDatabaseProductName() + ")");
            details.put("catalog", conn.getCatalog());
        } catch (Exception e) {
            dbStatus = "DOWN: " + e.getMessage();
            details.put("database", dbStatus);
        }

        details.put("jvm_version", System.getProperty("java.version"));
        details.put("active_threads", Thread.activeCount());

        HealthResponse response = HealthResponse.builder()
                .status("UP")
                .service("School Complaint Management System (SCMS)")
                .version("1.0.0")
                .timestamp(Instant.now())
                .details(details)
                .build();

        return ResponseEntity.ok(response);
    }
}
