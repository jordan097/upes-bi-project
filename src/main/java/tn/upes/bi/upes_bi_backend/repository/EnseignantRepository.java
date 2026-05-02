package tn.upes.bi.upes_bi_backend.repository;

import tn.upes.bi.upes_bi_backend.entity.Enseignant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface EnseignantRepository extends JpaRepository<Enseignant, Long> {

    List<Enseignant> findByStatut(String statut);
    List<Enseignant> findByDepartement(String departement);

    @Query("SELECT e.grade, COUNT(e) FROM Enseignant e GROUP BY e.grade")
    List<Object[]> countByGrade();

    @Query("SELECT e.departement, COUNT(e) FROM Enseignant e GROUP BY e.departement")
    List<Object[]> countByDepartement();
}