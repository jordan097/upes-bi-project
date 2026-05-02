package tn.upes.bi.upes_bi_backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity @Table(name = "finances")
@Data @NoArgsConstructor @AllArgsConstructor
public class Finance {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String anneeUniv;
    private String categorie;
    private String type;
    private BigDecimal montant;
    private String description;
    private LocalDate dateOperation;
}