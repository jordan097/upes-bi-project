package tn.upes.bi.upes_bi_backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity @Table(name = "etudiants")
@Data @NoArgsConstructor @AllArgsConstructor
public class Etudiant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String matricule;
    private String nom;
    private String prenom;
    private LocalDate dateNaissance;
    private String sexe;
    private String email;
    @ManyToOne @JoinColumn(name = "filiere_id")
    private Filiere filiere;
    private Integer anneeInscription;
    private String niveau;
    private String statut;
}