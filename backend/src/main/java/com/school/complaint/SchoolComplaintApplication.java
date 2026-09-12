package com.school.complaint;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SchoolComplaintApplication {

    public static void main(String[] args) {
        SpringApplication.run(SchoolComplaintApplication.class, args);
    }
}
