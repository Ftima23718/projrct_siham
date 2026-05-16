package com.gestionproduits.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JwtTokenDTO {
    private String accessToken;
    private String tokenType = "Bearer";
    private Long expiresIn;
}
