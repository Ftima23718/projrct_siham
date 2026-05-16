package com.gestionproduits.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterDTO {
    private String fullName;
    private String email;
    private String password;
}
