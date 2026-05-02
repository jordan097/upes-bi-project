package tn.upes.bi.upes_bi_backend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity @Table(name = "enseignants")
@Data @NoArgsConstructor @AllArgsConstructor
public class Enseignant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String matricule;
    private String nom;
    private String prenom;
    private String email;
    private String grade;
    private String departement;
    private LocalDate dateRecrutement;
    private String statut;
}