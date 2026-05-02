package tn.upes.bi.upes_bi_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "filieres")
@Data @NoArgsConstructor @AllArgsConstructor
public class Filiere {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String nom;
    private String departement;
    private Integer dureeAns;
}