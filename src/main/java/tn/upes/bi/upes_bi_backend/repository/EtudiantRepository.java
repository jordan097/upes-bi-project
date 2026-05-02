package tn.upes.bi.upes_bi_backend.repository;

import tn.upes.bi.upes_bi_backend.entity.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface EtudiantRepository extends JpaRepository<Etudiant, Long> {

    List<Etudiant> findByStatut(String statut);
    List<Etudiant> findByFiliereId(Long filiereId);
    List<Etudiant> findByNiveau(String niveau);

    @Query("SELECT e.statut, COUNT(e) FROM Etudiant e GROUP BY e.statut")
    List<Object[]> countByStatut();

    @Query("SELECT e.filiere.nom, COUNT(e) FROM Etudiant e GROUP BY e.filiere.nom")
    List<Object[]> countByFiliere();

    @Query("SELECT e.anneeInscription, COUNT(e) FROM Etudiant e GROUP BY e.anneeInscription ORDER BY e.anneeInscription")
    List<Object[]> countByAnneeInscription();
}