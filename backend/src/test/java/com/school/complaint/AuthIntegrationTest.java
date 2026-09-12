package com.school.complaint;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.school.complaint.dto.auth.LoginRequest;
import com.school.complaint.dto.auth.RefreshTokenRequest;
import com.school.complaint.dto.auth.RegisterRequest;
import com.school.complaint.entity.RoleName;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("Complete Auth Flow: Register -> Login -> Me -> Refresh -> RBAC Guard")
    void testAuthFlowAndRbac() throws Exception {
        String studentEmail = "student.test" + System.currentTimeMillis() + "@school.edu";
        RegisterRequest registerReq = new RegisterRequest(
                studentEmail,
                "StrongPassword123!",
                "Test Student",
                "+1234567890",
                RoleName.ROLE_STUDENT,
                null
        );

        // 1. Register student
        MvcResult registerResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.accessToken", notNullValue()))
                .andExpect(jsonPath("$.refreshToken", notNullValue()))
                .andExpect(jsonPath("$.user.email", is(studentEmail)))
                .andExpect(jsonPath("$.user.role", is("ROLE_STUDENT")))
                .andReturn();

        // 2. Login with valid credentials
        LoginRequest loginReq = new LoginRequest(studentEmail, "StrongPassword123!");
        MvcResult loginResult = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken", notNullValue()))
                .andExpect(jsonPath("$.refreshToken", notNullValue()))
                .andReturn();

        String loginResponseStr = loginResult.getResponse().getContentAsString();
        String accessToken = objectMapper.readTree(loginResponseStr).get("accessToken").asText();
        String refreshToken = objectMapper.readTree(loginResponseStr).get("refreshToken").asText();

        // 3. Login with invalid password returns 401
        LoginRequest badLoginReq = new LoginRequest(studentEmail, "WrongPassword!");
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badLoginReq)))
                .andExpect(status().isUnauthorized());

        // 4. Access /api/v1/auth/me with Bearer token
        mockMvc.perform(get("/api/v1/auth/me")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email", is(studentEmail)))
                .andExpect(jsonPath("$.role", is("ROLE_STUDENT")));

        // 5. Rotate refresh token
        RefreshTokenRequest refreshReq = new RefreshTokenRequest(refreshToken);
        mockMvc.perform(post("/api/v1/auth/refresh")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(refreshReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken", notNullValue()))
                .andExpect(jsonPath("$.refreshToken", notNullValue()));

        // 6. RBAC Guard: Student cannot access /admin-test -> 403 Forbidden
        mockMvc.perform(get("/api/v1/auth/admin-test")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isForbidden());

        // 7. Register an Admin user and verify admin access granted
        String adminEmail = "admin.test" + System.currentTimeMillis() + "@school.edu";
        RegisterRequest adminRegisterReq = new RegisterRequest(
                adminEmail,
                "AdminMasterPassword123!",
                "System Admin",
                null,
                RoleName.ROLE_ADMIN,
                null
        );

        MvcResult adminResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(adminRegisterReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.user.role", is("ROLE_ADMIN")))
                .andReturn();

        String adminAccessToken = objectMapper.readTree(adminResult.getResponse().getContentAsString()).get("accessToken").asText();

        mockMvc.perform(get("/api/v1/auth/admin-test")
                        .header("Authorization", "Bearer " + adminAccessToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message", is("Access granted to admin resource")));
    }
}
