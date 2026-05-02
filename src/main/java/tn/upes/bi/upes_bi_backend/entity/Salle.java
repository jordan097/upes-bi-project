package tn.upes.bi.upes_bi_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "salles")
@Data @NoArgsConstructor @AllArgsConstructor
public class Salle {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String code;
    private String nom;
    private String type;
    private Integer capacite;
    private String batiment;
    private String equipements;
}