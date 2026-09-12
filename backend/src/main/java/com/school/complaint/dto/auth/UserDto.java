package com.school.complaint.dto.auth;

import com.school.complaint.entity.User;

import java.util.UUID;

public record UserDto(
        UUID id,
        String email,
        String fullName,
        String phoneNumber,
        String role,
        Long departmentId,
        String departmentName
) {
    public static UserDto fromEntity(User user) {
        return new UserDto(
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                user.getPhoneNumber(),
                user.getRole().getName().name(),
                user.getDepartment() != null ? user.getDepartment().getId() : null,
                user.getDepartment() != null ? user.getDepartment().getName() : null
        );
    }
}
